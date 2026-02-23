-- ============================================================
-- Evans Premier Realty Group — Initial Database Schema
-- Supabase PostgreSQL + PostGIS
-- Run via: supabase db push  OR  paste into SQL Editor
-- ============================================================

-- Enable PostGIS for geospatial queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- ============================================================
-- LISTINGS TABLE
-- Stores normalized SimplyRETS listing data
-- ============================================================
CREATE TABLE IF NOT EXISTS listings (
  id              BIGSERIAL PRIMARY KEY,
  mls_id          TEXT UNIQUE NOT NULL,          -- SimplyRETS mlsId
  status          TEXT NOT NULL DEFAULT 'Active', -- Active | Pending | Closed | Cancelled

  -- Price
  list_price      NUMERIC(12,2),

  -- Address (flattened for fast filtering)
  address         JSONB NOT NULL DEFAULT '{}',   -- { full, streetNumber, streetName, city, state, zip }
  city            TEXT GENERATED ALWAYS AS (address->>'city') STORED,
  zip             TEXT GENERATED ALWAYS AS (address->>'zip') STORED,

  -- Core stats
  bedrooms        INTEGER,
  bathrooms_full  INTEGER,
  bathrooms_half  INTEGER,
  sqft            INTEGER,
  lot_size        INTEGER,
  year_built      INTEGER,
  garage_spaces   INTEGER,
  pool            BOOLEAN DEFAULT FALSE,
  subdivision     TEXT,
  school_district TEXT,
  property_type   TEXT,

  -- Media
  photos          TEXT[] DEFAULT '{}',

  -- Description
  description     TEXT,

  -- Raw SimplyRETS payload (full JSON for any field we need later)
  raw             JSONB DEFAULT '{}',

  -- Geo (PostGIS point for radius/bbox search)
  geo             GEOGRAPHY(POINT, 4326),

  -- Agent / office (flattened from raw)
  listing_agent   JSONB,   -- { firstName, lastName, contact }
  listing_office  JSONB,   -- { name, contact }

  -- IDX compliance
  idx_participation BOOLEAN DEFAULT TRUE,

  -- Sync metadata
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  synced_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for common filter patterns
CREATE INDEX IF NOT EXISTS listings_status_idx       ON listings (status);
CREATE INDEX IF NOT EXISTS listings_city_idx         ON listings (city);
CREATE INDEX IF NOT EXISTS listings_zip_idx          ON listings (zip);
CREATE INDEX IF NOT EXISTS listings_list_price_idx   ON listings (list_price);
CREATE INDEX IF NOT EXISTS listings_bedrooms_idx     ON listings (bedrooms);
CREATE INDEX IF NOT EXISTS listings_sqft_idx         ON listings (sqft);
CREATE INDEX IF NOT EXISTS listings_year_built_idx   ON listings (year_built);
CREATE INDEX IF NOT EXISTS listings_pool_idx         ON listings (pool) WHERE pool = TRUE;
CREATE INDEX IF NOT EXISTS listings_subdivision_idx  ON listings USING GIN (to_tsvector('english', COALESCE(subdivision, '')));
CREATE INDEX IF NOT EXISTS listings_geo_idx          ON listings USING GIST (geo);
CREATE INDEX IF NOT EXISTS listings_updated_at_idx   ON listings (updated_at DESC);
CREATE INDEX IF NOT EXISTS listings_idx_participation ON listings (idx_participation) WHERE idx_participation = TRUE;

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER listings_updated_at
  BEFORE UPDATE ON listings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- LEADS TABLE
-- Stores contact form submissions (also forwarded to Lofty CRM)
-- ============================================================
CREATE TABLE IF NOT EXISTS leads (
  id               BIGSERIAL PRIMARY KEY,
  name             TEXT NOT NULL,
  email            TEXT NOT NULL,
  phone            TEXT,
  message          TEXT,
  source           TEXT DEFAULT 'website',
  listing_mls_id   TEXT REFERENCES listings(mls_id) ON DELETE SET NULL,
  property_address TEXT,
  lofty_sent       BOOLEAN DEFAULT FALSE,
  lofty_sent_at    TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS leads_email_idx      ON leads (email);
CREATE INDEX IF NOT EXISTS leads_source_idx     ON leads (source);
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);

-- ============================================================
-- FAVORITES TABLE
-- Allows authenticated users to save listings
-- (Uses Supabase Auth user IDs)
-- ============================================================
CREATE TABLE IF NOT EXISTS favorites (
  id          BIGSERIAL PRIMARY KEY,
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  mls_id      TEXT NOT NULL REFERENCES listings(mls_id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, mls_id)
);

CREATE INDEX IF NOT EXISTS favorites_user_idx ON favorites (user_id);

-- ============================================================
-- SAVED SEARCHES TABLE
-- Allows authenticated users to save search filters
-- ============================================================
CREATE TABLE IF NOT EXISTS saved_searches (
  id          BIGSERIAL PRIMARY KEY,
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name        TEXT,
  filters     JSONB NOT NULL DEFAULT '{}',
  email_alert BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS saved_searches_user_idx ON saved_searches (user_id);

-- ============================================================
-- RPC: search_listings_bbox
-- PostGIS bounding-box search for map view
-- ============================================================
CREATE OR REPLACE FUNCTION search_listings_bbox(
  south FLOAT,
  west  FLOAT,
  north FLOAT,
  east  FLOAT,
  lim   INTEGER DEFAULT 100
)
RETURNS TABLE (
  mls_id      TEXT,
  list_price  NUMERIC,
  address     JSONB,
  bedrooms    INTEGER,
  bathrooms_full INTEGER,
  sqft        INTEGER,
  photos      TEXT[],
  status      TEXT,
  geo         GEOGRAPHY
)
LANGUAGE sql STABLE AS $$
  SELECT
    l.mls_id,
    l.list_price,
    l.address,
    l.bedrooms,
    l.bathrooms_full,
    l.sqft,
    l.photos,
    l.status,
    l.geo
  FROM listings l
  WHERE
    l.idx_participation = TRUE
    AND l.status = 'Active'
    AND l.geo && ST_MakeEnvelope(west, south, east, north, 4326)::geography
  ORDER BY l.updated_at DESC
  LIMIT lim;
$$;

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Listings: public read, service-role write only
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "listings_public_read"
  ON listings FOR SELECT
  USING (idx_participation = TRUE);

-- Leads: anon insert (contact forms), authenticated read own, service-role all
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "leads_anon_insert"
  ON leads FOR INSERT
  WITH CHECK (TRUE);  -- anyone can submit a lead

-- Favorites: users can CRUD their own rows only
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "favorites_own"
  ON favorites FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Saved searches: users can CRUD their own rows only
ALTER TABLE saved_searches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "saved_searches_own"
  ON saved_searches FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- SEED: Insert a test listing using SimplyRETS sandbox data
-- (Remove before production cutover)
-- ============================================================
/*
INSERT INTO listings (
  mls_id, status, list_price,
  address, bedrooms, bathrooms_full, sqft,
  photos, idx_participation
) VALUES (
  'TEST-001', 'Active', 425000,
  '{"full":"123 Demo Drive","city":"San Antonio","state":"TX","zip":"78249"}',
  4, 3, 2400,
  ARRAY['https://picsum.photos/seed/house1/800/600'],
  TRUE
) ON CONFLICT (mls_id) DO NOTHING;
*/

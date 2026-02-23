import type { NeighborhoodData, NeighborhoodSlug } from '@/types/listings'

export const NEIGHBORHOODS: Record<NeighborhoodSlug, NeighborhoodData> = {
  'alamo-ranch': {
    slug: 'alamo-ranch',
    name: 'Alamo Ranch / Far West Side',
    tagline: 'Master-Planned Living on San Antonio\'s Fastest-Growing Corridor',
    heroImage: '/images/neighborhoods/alamo-ranch.jpg',
    metaDescription: 'Search Alamo Ranch and Far West Side homes for sale in San Antonio, TX. Top NISD schools, master-planned community amenities, and new construction. James Evans REALTOR® — lpt Realty.',
    highlights: [
      'Top-rated Northside ISD schools including Harlan & Clark High Schools',
      'Master-planned community with parks, trails, and splash pads',
      'HEB Plus, Costco, Target — all daily errands within 5 minutes',
      'New construction and resale options from $280K–$600K+',
      'Easy access to SeaWorld, USAA, and Toyota Manufacturing campus',
      'Among San Antonio\'s fastest-appreciating suburban markets',
    ],
    schools: [
      { name: 'Harlan High School',      level: 'High',       district: 'Northside ISD', rating: 7 },
      { name: 'Clark High School',        level: 'High',       district: 'Northside ISD', rating: 8 },
      { name: 'Folks Middle School',      level: 'Middle',     district: 'Northside ISD', rating: 7 },
      { name: 'Steubing Elementary',      level: 'Elementary', district: 'Northside ISD', rating: 8 },
    ],
    searchTerms: ['Alamo Ranch', 'Far West Side', 'Westover Hills'],
    description: `Alamo Ranch and the Far West Side represent San Antonio's most dynamic growth story. Situated along Highway 151 and the Culebra Road corridor, this master-planned community has transformed open ranchland into one of the city's most sought-after suburban destinations — all while maintaining the easy pace that defines life outside Loop 410.

Families choose Alamo Ranch for its excellent Northside Independent School District schools, including veterans of the district's nationally recognized programs. The community feeds into Harlan High School, Clark High School, and multiple elementary campuses that consistently earn distinction designations from the Texas Education Agency.

The neighborhood's layout rewards those who value walkability within a sprawling Texas context. An HEB Plus anchors the retail core, with Target, Costco, and dozens of restaurants and service providers clustered along the 151 corridor — meaning most daily errands are resolved without ever reaching a major highway. Alamo Ranch Park provides athletic fields, a fishing lake, splash pads, and miles of walking trails for residents seeking outdoor connection.

Architecturally, Alamo Ranch delivers variety rarely found in a single master-planned community. You'll find everything from entry-level townhomes in the $280s to luxury builds pushing $600K, with the majority of the market concentrated in the $350K–$475K range. National builders like David Weekley, Highland Homes, and Perry Homes all maintain active phases, meaning buyers can often choose between resale value and the appeal of new construction with warranties and modern finishes.

Commutes tell an important story here. SeaWorld San Antonio sits just minutes away, Toyota's massive manufacturing campus is easily accessible via Highway 151, and USAA's northwest campus can be reached without touching IH-10. For those headed downtown, the drive runs 25–30 minutes depending on the time of day. The far west side's road network was designed with growth in mind, and expansion projects continue to improve connectivity as the area matures.

The real estate market here moves quickly when priced correctly. Days on market consistently track below the San Antonio median, driven by steady corporate relocation demand and the area's reputation for value relative to comparable suburban markets in Austin or Dallas. If you're searching for the combination of top schools, modern homes, and a price point that still offers room to build equity, the Far West Side deserves serious attention.`,
  },

  'alamo-heights': {
    slug: 'alamo-heights',
    name: 'Alamo Heights',
    tagline: 'San Antonio\'s Most Prestigious Inner-Loop Address',
    heroImage: '/images/neighborhoods/alamo-heights.jpg',
    metaDescription: 'Alamo Heights homes for sale in San Antonio, TX. Top-ranked AHISD schools, walkable Broadway corridor, historic architecture. James Evans REALTOR® — lpt Realty.',
    highlights: [
      'Alamo Heights ISD — one of Texas\'s top-ranked independent school districts',
      'Walkable Broadway corridor with independent restaurants and boutiques',
      'Historic homes: Craftsman bungalows, Spanish Revival, mid-century ranches',
      'Steps to Witte Museum, San Antonio Botanical Garden, Brackenridge Park',
      'Inner-loop location — minutes from downtown, Pearl, and the Medical Center',
      'San Antonio\'s most reliable long-term appreciation track record',
    ],
    schools: [
      { name: 'Alamo Heights High School', level: 'High',       district: 'Alamo Heights ISD', rating: 10 },
      { name: 'Alamo Heights Junior High',  level: 'Middle',     district: 'Alamo Heights ISD', rating: 10 },
      { name: 'Cambridge Elementary',       level: 'Elementary', district: 'Alamo Heights ISD', rating: 9  },
      { name: 'Woodridge Elementary',       level: 'Elementary', district: 'Alamo Heights ISD', rating: 9  },
    ],
    searchTerms: ['Alamo Heights', '78209'],
    description: `Alamo Heights occupies a singular position in San Antonio real estate — a genuinely walkable, architecturally rich inner-loop community with one of the state's most consistently strong public school systems and a neighborhood identity that has attracted discerning buyers for more than a century.

The Alamo Heights Independent School District is the neighborhood's defining feature for families. Operating as a completely independent district surrounded by the much larger North East ISD, AHISD runs a single high school that regularly ranks among Texas's top ten for academic performance, college placement, and athletic and fine arts achievement. The distinction between "in Alamo Heights ISD" and "adjacent to Alamo Heights" carries significant weight and is reflected clearly in pricing.

Architecturally, the neighborhood is a living museum of San Antonio residential design spanning the 1920s through the present. Craftsman bungalows, Spanish Revival stuccos, Tudor cottages, and mid-century ranches line streets shaded by ancient live oaks. The teardown-and-rebuild trend that gutted character from many similar markets has touched Alamo Heights but has not overwhelmed it — historic preservation values run deep among longtime residents, and many of the area's most celebrated homes have been thoughtfully restored rather than replaced.

Broadway serves as the neighborhood's commercial spine, offering a walkable collection of independent restaurants, boutiques, and service providers that rival anything San Antonio's Pearl district can claim. Dough Pizzeria, Chris Madrid's, and Il Sogno Osteria all draw citywide audiences. The Witte Museum, the San Antonio Botanical Garden, and Brackenridge Park — with its Japanese Tea Garden and golf course — are all within easy walking or cycling distance.

The real estate market here operates differently than most of San Antonio. Competition is genuine, move-in timelines are tighter, and sellers rarely need to negotiate aggressively on price. Entry points begin around $500K for a well-maintained bungalow needing cosmetic updates and climb past $2M for the area's finest renovated estates. The market rewards patience and preparation — buyers who come pre-approved and ready to act tend to succeed while others wait.

For investors and homeowners alike, Alamo Heights has delivered some of San Antonio's most reliable long-term appreciation, driven by the permanent scarcity of AHISD-zoned inventory and the neighborhood's position as the city's most recognized prestige address.`,
  },

  'helotes': {
    slug: 'helotes',
    name: 'Helotes',
    tagline: 'Hill Country Charm Minutes from San Antonio',
    heroImage: '/images/neighborhoods/helotes.jpg',
    metaDescription: 'Helotes homes for sale — Hill Country living northwest of San Antonio, TX. Acreage properties, Northside ISD, O\'Connor High School. James Evans REALTOR® — lpt Realty.',
    highlights: [
      'Hill Country topography — cedar hillsides, creeks, and limestone outcroppings',
      'Estate and acreage lots from ¼ acre to 5+ acres',
      'O\'Connor High School — highly rated NISD campus',
      'Historic Old Town Helotes with John T. Floore Country Store',
      'Easy IH-10 and 1604 access to USAA and the Medical Center',
      'Favorable price-per-acre vs. Dripping Springs or New Braunfels',
    ],
    schools: [
      { name: 'O\'Connor High School',   level: 'High',       district: 'Northside ISD', rating: 8 },
      { name: 'Hector Garcia Middle',    level: 'Middle',     district: 'Northside ISD', rating: 7 },
      { name: 'Helotes Elementary',      level: 'Elementary', district: 'Northside ISD', rating: 8 },
    ],
    searchTerms: ['Helotes', 'Leon Springs', '78023'],
    description: `Helotes sits at the edge of the Texas Hill Country northwest of San Antonio, offering the rare combination of genuine small-town character, dramatic natural scenery, and a commute to major employment centers that doesn't require a lifestyle sacrifice. For buyers who want acreage, elbow room, and views — without surrendering access to the city — Helotes consistently delivers.

The town itself maintains an identity distinct from San Antonio proper. Old Town Helotes preserves a genuinely historic commercial core along Bandera Road, anchored by John T. Floore Country Store, a legendary Texas music venue that has hosted Willie Nelson, Hank Williams, and Bob Hope since 1942. The Saturday night dancehalls and local diners give Helotes a cultural personality that no master-planned community can replicate.

Northside ISD serves the majority of Helotes, including O'Connor High School, which has earned a national reputation for academic programs, sports, and fine arts. The district's consistent TEA distinction ratings give families confidence that choosing a larger lot on the edge of the Hill Country doesn't mean compromising on school quality.

The topography here is the real differentiator. Buyers who choose Helotes are often those who want property with personality — cedar-covered hillsides, seasonal creeks, limestone outcroppings, and enough land that neighbors aren't a design consideration. Estate-style properties on one to five acres are common in this market, and the price-per-acre comparison to Central Texas alternatives like Dripping Springs or New Braunfels remains favorable.

Home styles range from custom Hill Country builds with metal roofs and limestone exteriors to well-maintained 1990s and 2000s suburban homes in established subdivisions like Helotes Estates, Sonoma Ranch, and Braun Station. The market accommodates buyers across a wide range from $380K for a four-bedroom on a quarter acre to $1.5M and above for custom estates on larger tracts.

The commute picture has improved significantly. Highway 1604 and IH-10 both provide direct access, and the Loop 1604 expansion has reduced the friction of reaching major employment centers including USAA, the Medical Center, and downtown. For many buyers, the trade of a 25-minute commute for Hill Country living and a dramatically different property type is an easy calculation.`,
  },

  'boerne': {
    slug: 'boerne',
    name: 'Boerne',
    tagline: 'Texas Hill Country Living with a Coveted Small-Town Core',
    heroImage: '/images/neighborhoods/boerne.jpg',
    metaDescription: 'Boerne TX homes for sale — Hill Country living 30 minutes from San Antonio. Top-rated Boerne ISD, Main Street charm, Guadalupe River. James Evans REALTOR® — lpt Realty.',
    highlights: [
      'Boerne ISD — small-district personal attention with exceptional TEA ratings',
      'Historic Main Street with independent restaurants and boutiques',
      'Guadalupe River — kayaking, fishing, and tubing from your backyard',
      'Cordillera Ranch and Esperanza master-planned luxury communities',
      'Cibolo Nature Center and Cibolo Creek trail system',
      'Sub-$400K townhomes to multi-million-dollar custom river estates',
    ],
    schools: [
      { name: 'Boerne High School',                  level: 'High',       district: 'Boerne ISD', rating: 9 },
      { name: 'Boerne Samuel V. Champion High School', level: 'High',      district: 'Boerne ISD', rating: 9 },
      { name: 'Boerne Middle School North',           level: 'Middle',     district: 'Boerne ISD', rating: 8 },
      { name: 'Cibolo Creek Elementary',              level: 'Elementary', district: 'Boerne ISD', rating: 9 },
    ],
    searchTerms: ['Boerne', 'Kendall County', '78006', '78015'],
    description: `Boerne (pronounced "Bernie" by locals) has become one of the Texas Hill Country's most coveted relocation destinations, attracting buyers from San Antonio, Austin, and across the country who want authentic small-town character, exceptional natural beauty, and the option to reach a major city within 30 minutes.

The town's German heritage is visible everywhere — in the limestone commercial buildings lining Main Street, the family-owned restaurants serving schnitzel alongside Texas brisket, and the annual Berges Fest celebrating the area's founding culture. The downtown core is genuinely walkable, with independent boutiques, art galleries, and restaurants that draw visitors from San Antonio on weekends and serve as a daily amenity for residents who live nearby.

Boerne ISD is a separate consideration and one of the primary reasons families choose this market over closer-in options. The district's small scale enables a level of personal attention and community investment that larger suburban districts struggle to achieve. Boerne High School, Boerne Samuel V. Champion High School, and the district's elementary campuses consistently earn top TEA ratings and have developed a reputation for producing well-rounded graduates who perform strongly at the collegiate level.

The real estate landscape in Boerne spans an unusually wide range. In the city limits and established neighborhoods like Cordillera Ranch and the Esperanza master-planned community, buyers find everything from sub-$400K townhomes to multi-million-dollar custom estates on the Guadalupe River. Moving further out into Kendall County, the land market offers genuine ranch and homestead opportunities at price points that remain remarkable by Texas Hill Country standards.

The Guadalupe River corridor that runs through Boerne is not simply a scenic feature — it's a functional outdoor amenity. Kayaking, fishing, and tubing draw residents to the water seasonally, and Cibolo Nature Center, City Park, and the trail system along Cibolo Creek provide year-round outdoor programming for families and active adults.

Buyers should understand that Boerne is genuinely growing, and growth is changing the character of the market. New construction phases from Taylor Morrison, Toll Brothers, and smaller custom builders are active throughout the area. The balance between protecting what makes Boerne special and accommodating population growth is an ongoing community conversation — which means buying now, before the next phase of development, likely represents the best value window available in this market.`,
  },

  'stone-oak': {
    slug: 'stone-oak',
    name: 'Stone Oak',
    tagline: 'North San Antonio\'s Premier Established Neighborhood',
    heroImage: '/images/neighborhoods/stone-oak.jpg',
    metaDescription: 'Stone Oak homes for sale in North San Antonio, TX. NEISD schools, Reagan High School, established amenities along Hwy 281. James Evans REALTOR® — lpt Realty.',
    highlights: [
      'Ronald Reagan High School — National Merit Scholars, top TEA ratings',
      'North East ISD — one of San Antonio\'s most trusted suburban districts',
      'Highest concentration of medical specialists in San Antonio',
      'Walkable Vineyard and Stone Oak Village retail corridors',
      'Gated community options and large custom-home lots',
      'Consistent corporate relocation demand from USAA, Valero, and CPS Energy',
    ],
    schools: [
      { name: 'Ronald Reagan High School', level: 'High',       district: 'North East ISD', rating: 9 },
      { name: 'Barbara Bush Middle School', level: 'Middle',    district: 'North East ISD', rating: 8 },
      { name: 'Stone Oak Elementary',       level: 'Elementary', district: 'North East ISD', rating: 9 },
    ],
    searchTerms: ['Stone Oak', 'North San Antonio', 'Stone Oak Pkwy', '78258', '78259'],
    description: `Stone Oak represents the gold standard of established North San Antonio suburban living — a mature, amenity-rich community where the landscaping has grown in, the school reputations are proven, and the infrastructure has kept pace with decades of population growth.

Located along Highway 281 North between Loop 1604 and Stone Oak Parkway, the area's geography places residents at the center of San Antonio's most active commercial corridor. The Stone Oak area contains some of the city's highest concentrations of medical specialists, making it the preferred choice for healthcare professionals employed at the South Texas Medical Center who want to minimize commute time while maximizing access to quality schools and amenities.

North East ISD serves Stone Oak, and the district's secondary schools here carry excellent reputations. Ronald Reagan High School has produced National Merit Scholars, championship athletic programs, and a performing arts program with significant regional recognition. The feeder elementary and middle schools maintain active parent communities and consistently strong TEA accountability ratings.

The commercial environment along 281 rivals or exceeds anything in San Antonio. The Vineyard shopping center, Stone Oak Village, and dozens of individual restaurant and service establishments mean that residents rarely need to travel south of Loop 1604 for daily needs. The density of medical offices, dental practices, and specialty healthcare providers makes Stone Oak uniquely self-contained for families with healthcare needs.

Architecturally, Stone Oak spans several decades of San Antonio residential development. Homes built in the 1990s in established sections like Stonebridge and The Estates at Stone Oak sit alongside 2000s construction in gated communities and more recent infill development as the area has continued to fill in. Price points range from entry-level condos in the $250K range to five-bedroom custom homes on larger lots exceeding $800K.

The resale market here benefits from strong, consistent demand. Corporate relocations from USAA, Valero, CPS Energy, and the healthcare industry create a recurring pool of buyers seeking exactly what Stone Oak provides: proven schools, established amenities, easy highway access, and homes in move-in condition. Well-priced listings routinely attract multiple offers, and the market's stability provides homeowners with confidence in their long-term investment.`,
  },

  'the-dominion': {
    slug: 'the-dominion',
    name: 'The Dominion',
    tagline: 'San Antonio\'s Premier Gated Luxury Community',
    heroImage: '/images/neighborhoods/the-dominion.jpg',
    metaDescription: 'The Dominion luxury homes for sale in San Antonio, TX. 24-hour guard gate, championship golf, custom estates from $900K+. James Evans REALTOR® — lpt Realty.',
    highlights: [
      '24-hour staffed gatehouse with private security throughout',
      'Dominion Country Club — championship golf, tennis, pickleball, pools',
      'San Antonio\'s widest range of luxury architectural styles',
      'Lots from ½ acre to multi-acre perimeter tracts',
      'Home to professional athletes, executives, and multi-generational families',
      'NEISD Churchill High School plus access to top private schools',
    ],
    schools: [
      { name: 'Churchill High School',    level: 'High',    district: 'North East ISD', rating: 9 },
      { name: 'Keystone School',          level: 'Private', district: 'Private',         rating: 10 },
      { name: 'Saint Mary\'s Hall',       level: 'Private', district: 'Private',         rating: 10 },
      { name: 'TMI — Episcopal School',   level: 'Private', district: 'Private',         rating: 9  },
    ],
    searchTerms: ['The Dominion', 'Dominion', '78257'],
    description: `The Dominion is San Antonio's most recognized luxury address — a 4,500-acre gated community on the city's northwest side that has served as home to professional athletes, C-suite executives, physicians, and multi-generational San Antonio families for more than four decades. The community's scale, security, and amenity base place it in a category few Texas communities can claim.

Entry into The Dominion requires passing through a staffed gatehouse with 24-hour security, and the interior road network connects custom homes through one of San Antonio's most beautifully maintained private landscapes. Mature live oaks and immaculate landscaping along the thoroughfares establish an immediate sense of separation from the surrounding city — a quality residents value highly and that photographs poorly compared to the lived experience.

The Dominion Country Club anchors the community's social infrastructure. The club offers a championship 18-hole golf course that has hosted PGA Tour and LPGA events, multiple tennis courts, a dedicated pickleball facility, resort-style pools, and dining venues ranging from casual poolside service to formal dining. Membership is separate from home purchase but expected by many residents and priced accordingly.

Architecturally, The Dominion contains San Antonio's most diverse collection of luxury residential styles. Mediterranean villas, French Provincial estates, contemporary glass-and-steel builds, and classic Texas limestone homes all coexist across lots ranging from half an acre to multi-acre tracts along the community's perimeter. Custom builders have been active here since the 1980s, and the design vocabulary reflects each decade's evolving luxury aesthetic.

The real estate market at The Dominion operates with different rules than San Antonio's broader housing market. Pricing typically begins around $900K for entry-level homes on smaller lots and extends well past $5M for the community's landmark estates. Days on market tend to run longer than the city median, reflecting a buyer pool that moves deliberately and rarely needs to make decisions under pressure. Well-prepared sellers with competitive pricing and superior presentation find willing buyers — the demand for The Dominion's lifestyle proposition is permanent and not particularly cyclical.

NEISD serves The Dominion's younger residents, with Churchill High School serving as the primary high school and carrying a reputation for strong academics and athletics. Many families in The Dominion also utilize San Antonio's private school network, including Keystone School, Saint Mary's Hall, and TMI — Episcopal School of Texas, all of which are easily accessible from the northwest side.`,
  },
}

export function getNeighborhood(slug: string): NeighborhoodData | null {
  return NEIGHBORHOODS[slug as NeighborhoodSlug] ?? null
}

export function getAllNeighborhoodSlugs(): NeighborhoodSlug[] {
  return Object.keys(NEIGHBORHOODS) as NeighborhoodSlug[]
}

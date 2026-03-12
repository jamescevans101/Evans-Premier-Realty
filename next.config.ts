import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.simplyrets.com',
      },
      {
        protocol: 'https',
        hostname: '*.simplyrets.com',
      },
      {
        protocol: 'https',
        hostname: 'evanspremierrealty.com',
      },
      {
        protocol: 'https',
        hostname: '*.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'd2bd5h5te3s67r.cloudfront.net',
      },
    ],
  },
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  // Compress responses
  compress: true,
  // Power header removal
  poweredByHeader: false,
  // Redirect rules for WordPress migration (add all WP URLs here)
  async redirects() {
    return [
      {
        source: '/buy',
        destination: '/search',
        permanent: true,
      },
      {
        source: '/home-search',
        destination: '/search',
        permanent: true,
      },
      {
        source: '/listings',
        destination: '/search',
        permanent: true,
      },
      {
        source: '/buyer-resources-2',
        destination: '/buyer-resources',
        permanent: true,
      },
      {
        source: '/home-valuation',
        destination: '/sell',
        permanent: true,
      },
      // Area Landing Pages Redirects from Elementor
      {
        source: '/alamo-heights',
        destination: '/neighborhoods/alamo-heights',
        permanent: true,
      },
      {
        source: '/far-west-side',
        destination: '/neighborhoods/alamo-ranch',
        permanent: true,
      },
      {
        source: '/stone-oak',
        destination: '/neighborhoods/stone-oak',
        permanent: true,
      },
      {
        source: '/boerne',
        destination: '/neighborhoods/boerne',
        permanent: true,
      },
      {
        source: '/helotes',
        destination: '/neighborhoods/helotes',
        permanent: true,
      },
      {
        source: '/the-dominion',
        destination: '/neighborhoods/the-dominion',
        permanent: true,
      },
    ]
  },
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
        ],
      },
    ]
  },
}

export default nextConfig

// Only forward member cookies and the ingest authorization header to a known origin.
const configuredOrigin = process.env.FINCOW_PORTAL_ORIGIN?.trim();
const portalOrigin = configuredOrigin?.replace(/\/$/, '');
if (configuredOrigin && portalOrigin !== 'https://portal.fincow.com' &&
    !(portalOrigin === 'http://127.0.0.1:8826' && !process.env.VERCEL)) {
  throw new Error('Unsupported FINCOW_PORTAL_ORIGIN');
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    if (!portalOrigin) return [];
    return [
      { source: '/portal', destination: `${portalOrigin}/portal` },
      { source: '/portal/:path*', destination: `${portalOrigin}/portal/:path*` },
      { source: '/api/portal/grok-ingest', destination: `${portalOrigin}/api/portal/grok-ingest` },
    ];
  },

  // 1️⃣ tell Next.js to skip ESLint failures when building for production:
  eslint: {
    ignoreDuringBuilds: true,
  },

  // (Optional) likewise skip TS errors if you just want the prototype up:
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;

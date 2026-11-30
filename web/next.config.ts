import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // An isolated local verification build must not overwrite another chat's .next.
  distDir: process.env.KARDIO_BUILD_DIR || ".next",
  // Standalone output bundles a self-contained server at .next/standalone/server.js
  // — the startup file Plesk's Passenger needs. On deploy, copy .next/static and
  // public/ next to it (standalone doesn't include them). See PLESK-DEPLOY.md.
  output: "standalone",
  // Pin the Turbopack workspace root to this app dir. Without this, Next infers
  // the root from parent folders (the repo has planning docs above web/) and the
  // dev/build can fail to resolve the Next package. See PROJECT-PLAN.md §4.
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Post/media images come from the headless WordPress on cms.kardio.az.
  // kardio.az is kept for the old-site images and og:image references.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cms.kardio.az" },
      { protocol: "https", hostname: "kardio.az" },
    ],
  },
  // Baseline security headers. No enforcing CSP yet: the site embeds LiveKit and third-party video,
  // so a CSP needs its own tested rollout. Camera/microphone stay allowed for the video consultation.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Permissions-Policy", value: "camera=(self), microphone=(self), geolocation=(), payment=()" },
        ],
      },
    ];
  },
  // Old Azerbaijani-letter slugs → new ASCII slugs: see middleware.ts (the
  // framework redirects() config mishandles non-ASCII source paths).
};

export default nextConfig;

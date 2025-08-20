import type { NextConfig } from "next";

const isPreview =
  process.env.VERCEL_ENV === "preview" || process.env.NEXT_PREVIEW === "1";

const frameAncestors = isPreview
  ? (process.env.PREVIEW_FRAME_ANCESTORS || "*")
  : "'self'";

const nextConfig: NextConfig = {
  // Keep prod strict; relax only for previews
  typescript: {
    ignoreBuildErrors: !!isPreview,
  },
  eslint: {
    ignoreDuringBuilds: !!isPreview,
  },

  // Optional: avoid remote image config headaches in previews
  images: { unoptimized: !!isPreview },

  // Allow your builder to embed previews in an <iframe>
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Do NOT set X-Frame-Options at all; rely on CSP below
          { key: "Content-Security-Policy", value: `frame-ancestors ${frameAncestors}` },
          // Helpful for postMessage origin checks
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

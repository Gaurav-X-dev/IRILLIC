import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/l-nm-product-highlight",
        destination: "/l-nm",
        permanent: true,
      },
      {
        source: "/products/irillic-l-nm",
        destination: "/l-nm",
        permanent: true,
      },
      {
        source: "/wp-content/uploads/:path+",
        destination: "/uploads/wordpress/:path+",
        permanent: false,
      },
    ];
  },
  async headers() {
    const csp = `default-src 'self'; base-uri 'self'; frame-ancestors 'none'; frame-src 'self' https://player.vimeo.com https://www.youtube-nocookie.com; form-action 'self'; object-src 'none'; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}; connect-src 'self' https:; media-src 'self' blob:`;
    const publicSiteCsp = csp
      .replace(
        /(script-src [^;]+)/,
        "$1 https://salesiq.zohopublic.com https://static.zohocdn.com https://js.zohocdn.com https://www.googletagmanager.com",
      )
      .replace(
        /(frame-src [^;]+)/,
        "$1 https://salesiq.zohopublic.com https://salesiq.zoho.com",
      )
      .replace(
        /(connect-src [^;]+)/,
        "$1 wss://vts.zohopublic.com https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com",
      )
      .replace(
        /(style-src [^;]+)/,
        "$1 https://static.zohocdn.com https://css.zohocdn.com",
      )
      .replace(
        /(font-src [^;]+)/,
        "$1 https://static.zohocdn.com https://css.zohocdn.com",
      );
    return [
      {
        // Everything but the uploaded files. A page's policy applies to the
        // document it is sent with, and sending it with a PDF breaks the
        // browser's own viewer: Chrome renders a PDF inside an internal
        // frame, which "frame-ancestors 'none'" and "object-src 'none'"
        // forbid, so the tab opens empty.
        source: "/((?!uploads/).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
      {
        // Public pages share the support launcher, including on client navigation.
        source:
          "/((?!(?:admin|dashboard|login|register|forgot-password|reset-password|api|_next|uploads)(?:/|$)).*)",
        headers: [{ key: "Content-Security-Policy", value: publicSiteCsp }],
      },
      {
        // Uploads are images, PDFs and MP4 only, each checked against its
        // declared type and its file signature before it is stored, so there
        // is no markup or script here for a policy to constrain. nosniff is
        // what matters and it stays: it stops the browser second-guessing a
        // stored file's type.
        source: "/uploads/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

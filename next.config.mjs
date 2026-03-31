/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/do-the-dip",
        destination: "https://7-layer-dip.vercel.app/",
      },
      {
        source: "/do-the-dip/:path*",
        destination: "https://7-layer-dip.vercel.app/:path*",
      },
    ];
  },
};

export default nextConfig;

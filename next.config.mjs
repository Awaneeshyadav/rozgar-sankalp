/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "nominatim.openstreetmap.org",
      },
    ],
  },
}

export default nextConfig

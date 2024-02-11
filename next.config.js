/** @type {import('next').NextConfig} */
const nextConfig = {}
module.exports = {
  // reactStrictMode: true,
  // images: {
  //   domains: ["192.168.0.131"],
  // },
  images: {
    // domains: ["192.168.0.131"],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: "192.168.0.131",
        pathname: '**',
      },
    ],
  },
}
// module.exports = nextConfig

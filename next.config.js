/** @type {import('next').NextConfig} */
const nextConfig = {}
module.exports = {
  // reactStrictMode: true,
  // images: {
  //   domains: ["192.168.0.131"],
  // },
  images: {
    domains: ["office.iithost.com", "localhost"],
    // remotePatterns: [
    //   {
    //     protocol: 'https',
    //     hostname: "**",
    //     // pathname: '**',
    //   },
    // ],
  },
}
// module.exports = nextConfig

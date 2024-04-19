
module.exports = {
  output: 'standalone',
  // This is needed for images to work, otherwise we get unhandled runtime errors when trying to load images
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '900mb',
    },
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
}

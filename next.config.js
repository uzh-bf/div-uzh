module.exports = {
  reactStrictMode: false,
  eslint: {
    dirs: ['components', 'hooks', 'lib', 'pages'],
    // Warning: Dangerously allow production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  compress: true,
  trailingSlash: false,
  async rewrites() {
    return [
      {
        source: '/impressum',
        destination: '/simplesites/impressum',
      },
      {
        source: '/de/impressum',
        destination: '/de/simplesites/impressum',
      },
      {
        source: '/en/impressum',
        destination: '/en/simplesites/impressum',
      },
      {
        source: '/about',
        destination: '/simplesites/ueber-das-projekt',
      },
      {
        source: '/de/about',
        destination: '/de/simplesites/ueber-das-projekt',
      },
      {
        source: '/en/about',
        destination: '/en/simplesites/ueber-das-projekt',
      },
      {
        source: '/illustrations/photoshop',
        destination: '/simplesites/illustrationen-photoshop',
      },
      {
        source: '/de/illustrations/photoshop',
        destination: '/de/simplesites/illustrationen-photoshop',
      },
      {
        source: '/en/illustrations/photoshop',
        destination: '/en/simplesites/illustrationen-photoshop',
      },
      {
        source: '/illustrations/r-markdown',
        destination: '/simplesites/interaktive-animationen-mit-r-markdown',
      },
      {
        source: '/de/illustrations/r-markdown',
        destination: '/de/simplesites/interaktive-animationen-mit-r-markdown',
      },
      {
        source: '/en/illustrations/r-markdown',
        destination: '/en/simplesites/interaktive-animationen-mit-r-markdown',
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/de',
        permanent: false,
      },
      {
        source: '/uzh_icons',
        destination: '/de/uzh_icons',
        permanent: false,
      },
      {
        source: '/lunchtalks',
        destination: '/de/lunchalks',
        permanent: false,
      },
      {
        source: '/about',
        destination: '/de/about',
        permanent: false,
      },
      {
        source: '/impressum',
        destination: '/de/impressum',
        permanent: false,
      },
      {
        source: '/illustrations',
        destination: '/de/illustrations',
        permanent: false,
      },
      {
        source: '/illustrations/photoshop',
        destination: '/de/illustrations/photoshop',
        permanent: false,
      },
      {
        source: '/illustrations/r-markdown',
        destination: '/de/illustrations/r-markdown',
        permanent: false,
      },
    ]
  },
}

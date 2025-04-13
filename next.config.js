module.exports = {
  output: 'export',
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
        source: '/404',
        destination: '/de/404',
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
        source: '/visualizations',
        destination: '/de/visualizations',
        permanent: false,
      },
      {
        source: '/vis/drawn-icons',
        destination: '/de/vis/drawn-icons',
        permanent: false,
      },
      {
        source: '/vis/doodly',
        destination: '/de/vis/doodly',
        permanent: false,
      },
      {
        source: '/vis/animaker',
        destination: '/de/vis/animaker',
        permanent: false,
      },
      {
        source: '/vis/h5p-animations',
        destination: '/de/vis/h5p-animations',
        permanent: false,
      },
      {
        source: '/visualizations/r-markdown',
        destination: '/de/visualizations/r-markdown',
        permanent: false,
      },
    ]
  },
}

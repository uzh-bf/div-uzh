/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.org/docs/gatsby-config/
 */
const path = require(`path`)

module.exports = {
  plugins: [
    {
      resolve: `gatsby-plugin-gtag-outbound`,
      options: {
        // The property ID; the tracking code won't be generated without it
        trackingId: "UA-33258666-22",
        // Defines where to place the tracking script - `true` in the head and `false` in the body
        head: false,
        // Setting this parameter is optional
        anonymize: true,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/src/data/tools`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/src/data/media`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/src/data/lunchtalks`,
      },
    },
    `gatsby-transformer-json`,
    {
      resolve: `gatsby-plugin-material-ui`,
      options: {
        stylesProvider: {
          injectFirst: true,
        },
      },
    },
    {
      resolve: "gatsby-plugin-zopfli",
      options: {
        extensions: ["css", "html", "js", "svg"],
      },
    },
    {
      resolve: "gatsby-plugin-seo",
      options: {
        siteName: "Digitale Visualisierung",
        defaultSiteImage: "banner.jpg",
        siteUrl: "https://bf-digviz-stage.herokuapp.com",
        globalSchema: `{
            "@type": "WebSite",
            "@id": "https://bf-digviz-stage.herokuapp.com",
            "url": "https://bf-digviz-stage.herokuapp.com",
            "name": "Digitale Visualisierung",
            "publisher": {
              "@id": "https://www.div.uzh.ch/about"
            },
            "image": {
              "@type": "ImageObject",
              "@id": "https://bf-digviz-stage.herokuapp.com/#banner",
              "url": "https://bf-digviz-stage.herokuapp.com/banner.jpg",
              "caption": "Digitale Visualisierung"
            }
          }`,
      },
    },
    `gatsby-plugin-react-helmet`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
  ]
}

import React from 'react'
import { SEO, useSEO } from 'gatsby-plugin-seo'
import { cleanupURL } from '../../lib/urlCleaner'

export default function SocialMetadata(props) {
  let { siteUrl } = useSEO()
  let pagePath = cleanupURL(props.name)
  return (
    <SEO
      title={'Digitale Visualisierung - ' + props.name}
      description={props.descshort}
      pagePath={pagePath}
      schema={`{
              "@context": "http://schema.org",
              "@type": "WebPage",
              "mainEntity": {
                "@type": "Organization",
                "name": "Digitale Visualisierung",
                "image": "${siteUrl}/banner.jpg"
              }
            }`}
    />
  )
}

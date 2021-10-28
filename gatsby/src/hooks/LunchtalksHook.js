import { graphql, useStaticQuery } from 'gatsby'

export const useLunchtalksQuery = () => {
  const data = useStaticQuery(graphql`
    query LunchtalksQuery {
      allLunchtalksJson {
        edges {
          node {
            title
            subtitle
            name
            company
            text
            link
            picture {
              childImageSharp {
                fluid {
                  ...GatsbyImageSharpFluid
                }
              }
            }
          }
        }
      }
    }
  `)
  return data.allLunchtalksJson
}

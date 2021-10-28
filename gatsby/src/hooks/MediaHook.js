import { graphql, useStaticQuery } from 'gatsby'

export const useMediaQuery = () => {
  const data = useStaticQuery(graphql`
    query MediaQuery {
      allMediaJson {
        edges {
          node {
            name
            descshort
            mediatype
            style
            licence
          }
        }
      }
    }
  `)
  return data.allMediaJson
}

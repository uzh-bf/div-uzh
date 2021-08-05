import { graphql, useStaticQuery } from 'gatsby'

export const useMediaFilterQuery = () => {
  const data = useStaticQuery(graphql`
    query MediaFilterQuery {
      allMediaFilterJson {
        edges {
          node {
            title
            ref
            items
            orConnection
          }
        }
      }
    }
  `)
  return data.allMediaFilterJson
}

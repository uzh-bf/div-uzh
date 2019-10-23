import { useStaticQuery, graphql } from "gatsby"
export const useFilterQuery = () => {
  const data = useStaticQuery(graphql`
  query FilterQuery{
    allFilterJson {
      edges {
        node {
          title
          toolRef
          items
        }
      }
    }
  }
`)
  return data.allFilterJson
}
import { graphql, useStaticQuery } from "gatsby"

export const useMediaQuery = () => {
  const data = useStaticQuery(graphql`
  query MediaQuery{
    allToolsJson {
      edges {
        node {
          name
          descshort
          visualization
          output
        }
      }
    }
  }  
`)
  return data.allToolsJson
}
import { useStaticQuery, graphql } from "gatsby"
export const useMediaQuery = () => {
  const data = useStaticQuery(graphql`
  query MediaQuery{
    allToolsJson {
      edges {
        node {
          name
          descshort
          filtervisualization
          filteroutput
        }
      }
    }
  }  
`)
  return data.allToolsJson
}
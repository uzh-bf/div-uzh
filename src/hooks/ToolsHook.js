import { useStaticQuery, graphql } from "gatsby"
export const useToolsQuery = () => {
  const data = useStaticQuery(graphql`
  query ToolsQuery{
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
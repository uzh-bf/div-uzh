import { graphql, useStaticQuery } from "gatsby"

export const useToolsQuery = () => {
  const data = useStaticQuery(graphql`
  query ToolsQuery{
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
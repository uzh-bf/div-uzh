import { useStaticQuery, graphql } from "gatsby"
export const useToolsQuery = () => {
  const data = useStaticQuery(graphql`
  query ToolsQuery{
    allToolsJson {
      edges {
        node {
          name
          filtervisualization
          filteroutput
          link
        }
      }
    }
  }  
`)
  return data.allToolsJson
}
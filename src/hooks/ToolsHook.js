import { useStaticQuery, graphql } from "gatsby"
export const useToolsQuery = () => {
  const data = useStaticQuery(graphql`
  query ToolsQuery{
    allSingleToolJson {
      edges {
        node {
          name
          filterVisualization
          filterOutput
          link
        }
      }
    }
  }  
`)
  return data.allSingleToolJson
}
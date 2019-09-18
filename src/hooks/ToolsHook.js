import { useStaticQuery, graphql } from "gatsby"
export const useToolsQuery = () => {
  const data = useStaticQuery(graphql`
  query ToolsQuery{
    allToolsJson {
      edges {
        node {
          name
          visualization
          output
          interaktiv
          pricing
          link
        }
      }
    }
  }  
`)
  return data.allToolsJson
}
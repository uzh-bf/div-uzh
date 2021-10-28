import { graphql, useStaticQuery } from 'gatsby'

export const useToolsQuery = () => {
  const data = useStaticQuery(graphql`
    query ToolsQuery {
      allToolsJson {
        edges {
          node {
            name
            descshort
            datalocation
            visualization
            output
            software
            plattform
          }
        }
      }
    }
  `)
  return data.allToolsJson
}

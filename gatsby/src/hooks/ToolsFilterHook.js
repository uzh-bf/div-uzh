import { graphql, useStaticQuery } from 'gatsby'

export const useToolsFilterQuery = () => {
  const data = useStaticQuery(graphql`
    query ToolsFilterQuery {
      allToolsFilterJson {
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
  return data.allToolsFilterJson
}

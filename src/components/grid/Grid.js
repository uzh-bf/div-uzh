import React from "react"
import * as JsSearch from "js-search"
import { Box, Grid, Typography } from "@material-ui/core"

import GridTile from "./GridTile"

function TileGrid (props) {
  let result = findData(props.selectedData, props.data, props.filterSettings)
  if (result.length > 0) {
    return (
      <Grid container mx="auto">
        {
          result.map((node) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={node.name}>
                <GridTile key={node.name} data={node} chips={node[props.chipKey]}/>
              </Grid>
            ),
          )
        }
      </Grid>
    )
  } else {
    return (
      <Box textAlign="center">
        <Typography variant="subtitle1">{props.message}</Typography>
      </Box>
    )
  } 
}

function findData(selectedData, data) {
  let fullData = data.edges.map(({ node }) => node)
  let result = fullData

  if (selectedData.length > 0) {
    let findings = []
    let searches = createSearchParams(selectedData)
    searches.forEach(search => {
      const postIndex = new JsSearch.Search("name")

      let ref = [...new Set(search.map(node => node.ref))]
      ref.forEach((category) => postIndex.addIndex([category])) //indexe nur setzten wenn auch etwas aus der kategorie gefiltert wird

      postIndex.addDocuments(fullData)

      let finding = postIndex.search(search.map(s => s.name).join("&")) //für jede search müssen alle zutreffen
      findings.push(finding)
    })
    console.log(findings)
    result = [].concat.apply([], findings) //combine all the results
    result = result.filter((item, index) => result.indexOf(item) === index) //make sure every hit is unique
    console.log(result)
  }

  return result.sort(function(a, b) {
    if (a.name.toLowerCase() < b.name.toLowerCase()) return -1
    if (a.name.toLowerCase() > b.name.toLowerCase()) return 1
    return 0
  })
}

/**
 * Damit eine "OR" Verknüpfung funktioniert muss pro OR eine Suche über das gesamte Datenset gemacht werden.
 * Dazu werden jedem einzelnen OR alle AND verknüfpungen angehängt.
 * Danach kann pro retuntem set ein Search gemacht werden und die resultierenden Arrays bilden zusammen das Resultat
 * @param selectedData
 * @returns {*[]|*}
 */
function createSearchParams(selectedData) {
  let andConnections = selectedData.filter(selection => !selection.orConnection)
  let orConnections = selectedData.filter(selection => selection.orConnection)

  if (orConnections.length > 0) {
    return orConnections.map(con => [con].concat(andConnections))
  } else {
    return [andConnections]
  }
}

export default TileGrid
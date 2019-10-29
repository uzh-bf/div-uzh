import React from "react"

//TODO use!
export function filterData(filter, data) {
  var data = data.edges.map(({ node }) => node)
  var result = []
  if (filter.length > 0) {
    data.forEach(element => {
      filter.forEach(fil => {
        console.log(fil)
        if (element.hasOwnProperty(fil.column) && element[fil.column].contains(fil.keyword)) {
          result.push(element)
        }
      })
    })
  } else {
    result = data
  }
  return data
}
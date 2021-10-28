import * as JsSearch from 'js-search'

export function searchByTerm(items: any, term: string) {
  const postIndex = new JsSearch.Search('title')
  postIndex.indexStrategy = new JsSearch.AllSubstringsIndexStrategy()
  postIndex.addIndex('title')
  postIndex.addDocuments(items)

  return postIndex.search(term)
}

export function searchByFilter(selectedData: any, data: any) {
  let result = data

  if (selectedData.length > 0) {
    let findings: any[]
    findings = []
    const searches = createSearchParams(selectedData)

    searches.forEach((search: any) => {
      const postIndex = new JsSearch.Search('title')
      postIndex.addIndex('filterAttributes')
      postIndex.addDocuments(data)
      const selectedFilters = search.map((item: any) => item.name).join('&')
      const finding = postIndex.search(selectedFilters)
      findings.push(finding)
    })

    result = [].concat.apply([], findings) //combine all the results
    result = result.filter(
      (item: any, index: number) => result.indexOf(item) === index
    ) //make sure every hit is unique
  }
  return result
}

function createSearchParams(selectedData: any) {
  function cartesian(...args: any[]) {
    let result: any[]
    result = []

    function helper(arr: any, i: number) {
      args[i].forEach((element: any) => {
        let a = arr.slice(0) // clone arr
        a.push(element)
        if (i == args.length - 1) result.push(a)
        else helper(a, i + 1)
      })
    }
    helper([], 0)
    return result
  }

  function groupArrayOfObjects(list: any, key: any) {
    return list.reduce(function (rv: any, x: any) {
      ;(rv[x[key]] = rv[x[key]] || []).push(x)
      return rv
    }, {})
  }

  const andConnections = selectedData.filter(
    (selection: any) => !selection.orConnection
  )
  const orConnections = selectedData.filter(
    (selection: any) => selection.orConnection
  )

  let groupedOrConnectionstemp = groupArrayOfObjects(
    orConnections,
    'filterCategory'
  )
  let groupedOrConnections: any[]
  groupedOrConnections = []

  if (Object.keys(groupedOrConnectionstemp).length == 1) {
    groupedOrConnections =
      groupedOrConnectionstemp[Object.keys(groupedOrConnectionstemp)[0]]
    if (groupedOrConnections.length > 1) {
      groupedOrConnections = Object.values(groupedOrConnections)
    }
  } else if (Object.keys(groupedOrConnectionstemp).length > 1) {
    groupedOrConnections = Object.values(groupedOrConnectionstemp)
  }
  let orConnectionsFinal = []

  if (Object.keys(groupedOrConnectionstemp).length > 1) {
    orConnectionsFinal = cartesian(
      groupedOrConnections[0],
      groupedOrConnections[1]
    )
  } else {
    orConnectionsFinal = groupedOrConnections
  }

  if (orConnections.length > 0) {
    if (Object.keys(groupedOrConnectionstemp).length == 1) {
      return orConnectionsFinal.map((con: any) => [con].concat(andConnections))
    }
    return orConnectionsFinal.map((con: any) => con.concat(andConnections))
  } else {
    return [andConnections]
  }
}

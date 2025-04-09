import * as JsSearch from 'js-search'
import { SingleFilter } from '../components/filter/reducer'
import { MediaPage, ToolPage } from './types'

export function searchByTerm(items: (MediaPage | ToolPage)[], term: string) {
  const postIndex = new JsSearch.Search('title')
  postIndex.indexStrategy = new JsSearch.AllSubstringsIndexStrategy()
  postIndex.addIndex('title')
  postIndex.addDocuments(items)

  return postIndex.search(term)
}

export function searchByFilter({
  selectedFilters,
  pagesData,
}: {
  selectedFilters: SingleFilter[]
  pagesData: (MediaPage | ToolPage)[]
}) {
  if (selectedFilters.length === 0) {
    return pagesData
  }

  // build search index
  const postIndex = new JsSearch.Search('title')
  postIndex.addIndex('filterAttributes')
  postIndex.addDocuments(pagesData)

  // group filters by category (OR connections are to be applied within category)
  const filtersByCategory = selectedFilters.reduce<
    Record<string, SingleFilter[]>
  >((acc, filter) => {
    if (!acc[filter.filterCategory]) {
      acc[filter.filterCategory] = []
    }
    acc[filter.filterCategory].push(filter)
    return acc
  }, {})

  // start with all pages
  let results = pagesData

  // process each category with AND logic between categories
  Object.values(filtersByCategory).forEach((filters) => {
    let categoryResults: (MediaPage | ToolPage)[] = []

    // separate OR and AND filters within this category
    const orFilters = filters.filter((filter) => filter.orConnection)
    const andFilters = filters.filter((filter) => !filter.orConnection)

    // process OR filters - any match is acceptable
    if (orFilters.length > 0) {
      orFilters.forEach((filter) => {
        const filterResults = postIndex.search(filter.name)
        categoryResults = [...categoryResults, ...filterResults]
      })

      // remove duplicates from OR results
      categoryResults = categoryResults.filter(
        (item, index, self) =>
          self.findIndex((i) => i.title === item.title) === index
      )
    }

    // process AND filters - all must match
    if (andFilters.length > 0) {
      let andResults = results

      andFilters.forEach((filter) => {
        const filterResults: (MediaPage | ToolPage)[] = postIndex.search(
          filter.name
        )
        andResults = andResults.filter((item) =>
          filterResults.some(
            (filteredItem) => filteredItem.title === item.title
          )
        )
      })

      // set category results
      categoryResults = andResults
    }

    // apply AND logic between categories by intersecting with previous results
    results = results.filter((item) =>
      categoryResults.some((catItem) => catItem.title === item.title)
    )
  })

  return results
}

import React, { useReducer, useState } from 'react'
import {
  MediaFilter,
  MediaFilterCategory,
  MediaPage,
  ToolFilter,
  ToolFilterCategory,
  ToolPage,
} from '../../lib/types'
import TileGrid from '../grid/Grid'
import FilterTab from './FilterTab'
import reducer, {
  addMedia,
  addTools,
  FilterAction,
  FilterState,
  SingleFilter,
  termMedia,
  termTools,
} from './reducer'
import Tabs from './Tabs'

function Filter({
  mediaFilterCategories,
  mediaFilters,
  toolFilterCategories,
  toolFilters,
  mediaPages,
  toolPages,
  language,
}: {
  mediaFilterCategories: MediaFilterCategory[]
  mediaFilters: MediaFilter[]
  toolFilterCategories: ToolFilterCategory[]
  toolFilters: ToolFilter[]
  mediaPages: MediaPage[]
  toolPages: ToolPage[]
  language: string
}) {
  const [expandFilter, setExpandFilter] = useState(true)

  // TODO: replace this status management with useLocalStorage from useHooks as soon as switch to React 18 has been successful
  let initialState: FilterState = {
    mediaFilter: [],
    mediaTerm: '',
    toolsFilter: [],
    toolsTerm: '',
    selectedTab: 'media', // media and tool tab are available
  }

  if (
    typeof window !== 'undefined' &&
    localStorage.getItem('SelectedFilters') !== null
  ) {
    const temp = localStorage.getItem('SelectedFilters')
    initialState = temp !== null ? JSON.parse(temp) : initialState
  }

  const [state, dispatch] = useReducer<
    React.Reducer<FilterState, FilterAction>
  >(reducer, initialState)

  if (typeof window !== 'undefined') {
    localStorage.setItem('SelectedFilters', JSON.stringify(state))
  }

  const nothingFoundText =
    language === 'en'
      ? "Oops... unfortunately we couldn't find a suitable medium for you!"
      : 'Oops... leider konnten wir kein passendes Medium für dich finden!'

  const tabsContent = {
    media: (
      <>
        <FilterTab
          filterCategories={mediaFilterCategories}
          filterContent={mediaFilters}
          selectedData={state.mediaFilter}
          setFilter={(newFilters: SingleFilter[]) =>
            dispatch(addMedia(newFilters))
          }
          searchTerm={state.mediaTerm}
          setSearchTerm={(term: string) => dispatch(termMedia(term))}
          language={language}
        />
        <TileGrid
          pathFolder="media"
          selectedFilters={state.mediaFilter}
          pagesData={mediaPages}
          filterContent={mediaFilters}
          filterCategories={mediaFilterCategories}
          searchTerm={state.mediaTerm}
          message={nothingFoundText}
          language={language}
        />
      </>
    ),
    tools: (
      <>
        <FilterTab
          filterCategories={toolFilterCategories}
          filterContent={toolFilters}
          selectedData={state.toolsFilter}
          setFilter={(f: SingleFilter[]) => dispatch(addTools(f))}
          searchTerm={state.toolsTerm}
          setSearchTerm={(term: string) => dispatch(termTools(term))}
          language={language}
        />
        <TileGrid
          pathFolder="tools"
          selectedFilters={state.toolsFilter}
          pagesData={toolPages}
          filterContent={toolFilters}
          filterCategories={toolFilterCategories}
          searchTerm={state.toolsTerm}
          message={nothingFoundText}
          language={language}
        />
      </>
    ),
  }

  return (
    <Tabs
      selectedTab={state.selectedTab}
      dispatch={dispatch}
      tabs={tabsContent}
      expand={() => {
        if (!expandFilter) {
          setExpandFilter(true)
        }
      }}
      language={language}
    >
      {tabsContent[state.selectedTab as keyof typeof tabsContent]}
    </Tabs>
  )
}

export default Filter

const ADD_MEDIA = 'ADD_MEDIA'
const TERM_MEDIA = 'TERM_MEDIA'
const ADD_TOOLS = 'ADD_TOOLS'
const TERM_TOOLS = 'TERM_TOOLS'
const SELECTED_TAB = 'SELECTED_TAB'

export const addMedia = (mediaFilter: string) => ({
  type: ADD_MEDIA,
  mediaFilter,
})

export const addTools = (toolsFilter: string) => ({
  type: ADD_TOOLS,
  toolsFilter,
})

export const termMedia = (mediaTerm: string) => ({
  type: TERM_MEDIA,
  mediaTerm,
})

export const termTools = (toolsTerm: string) => ({
  type: TERM_TOOLS,
  toolsTerm,
})

export const setSelectedTab = (selectedTab: string) => ({
  type: SELECTED_TAB,
  selectedTab,
})

const reducer = (state: any, action: any) => {
  switch (action.type) {
    case ADD_MEDIA:
      return { ...state, mediaFilter: action.mediaFilter }
    case ADD_TOOLS:
      return { ...state, toolsFilter: action.toolsFilter }
    case SELECTED_TAB:
      return { ...state, selectedTab: action.selectedTab }
    case TERM_MEDIA:
      return { ...state, mediaTerm: action.mediaTerm }
    case TERM_TOOLS:
      return { ...state, toolsTerm: action.toolsTerm }
    default:
      return state
  }
}

export default reducer

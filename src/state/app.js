const initialState = {
  mediaFilter: [],
  mediaTerm: "",
  toolsFilter: [],
  toolsTerm: "",
  selectedTab: "Medien",
}

const ADD_MEDIA = "ADD_MEDIA"
const TERM_MEDIA = "TERM_MEDIA"
const ADD_TOOLS = "ADD_TOOLS"
const TERM_TOOLS = "TERM_TOOLS"
const SELECTED_TAB = "SELECTED_TAB"

export const addMedia = mediaFilter => ({
  type: ADD_MEDIA, mediaFilter,
})

export const addTools = toolsFilter => ({
  type: ADD_TOOLS, toolsFilter,
})

export const termMedia = mediaTerm => ({
  type: TERM_MEDIA, mediaTerm,
})

export const termTools = toolsTerm => ({
  type: TERM_TOOLS, toolsTerm,
})

export const setSelectedTab = selectedTab => ({
  type: SELECTED_TAB, selectedTab,
})

export default (state = initialState, action) => {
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
};
const initialState = {
  mediaFilter: [],
  toolsFilter: [],
  selectedTab: "Medien",
}

const ADD_MEDIA = "ADD_MEDIA"
const ADD_TOOLS = "ADD_TOOLS"
const SELECTED_TAB = "SELECTED_TAB"

export const addMedia = mediaFilter => ({
  type: ADD_MEDIA, mediaFilter,
})

export const addTools = toolsFilter => ({
  type: ADD_TOOLS, toolsFilter,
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
    default:
      return state
  }
};
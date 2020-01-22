const initialState = {
  mediaFilter: [],
  toolsFilter: [],
}

const ADD_MEDIA = "ADD_MEDIA"
const ADD_TOOLS = "ADD_TOOLS"

export const addMedia = mediaFilter => ({
  type: ADD_MEDIA, mediaFilter,
})

export const addTools = toolsFilter => ({
  type: ADD_TOOLS, toolsFilter,
})

export default (state = initialState, action) => {
  switch (action.type) {
    case ADD_MEDIA:
      return { ...state, mediaFilter: action.mediaFilter }
    case ADD_TOOLS:
      return { ...state, toolsFilter: action.toolsFilter }
    default:
      return state
  }
};
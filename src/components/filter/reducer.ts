export interface SingleFilter {
  name: string
  orConnection: boolean
  filterCategory: string
}

export interface FilterState {
  mediaFilter: SingleFilter[]
  mediaTerm: string
  toolsFilter: SingleFilter[]
  toolsTerm: string
  selectedTab: string
}

// Define Action type
export type FilterAction =
  | { type: 'ADD_MEDIA'; payload: SingleFilter[] }
  | { type: 'ADD_TOOLS'; payload: SingleFilter[] }
  | { type: 'TERM_MEDIA'; payload: string }
  | { type: 'TERM_TOOLS'; payload: string }
  | { type: 'SET_SELECTED_TAB'; payload: string }

// action creators
export const addMedia = (filter: SingleFilter[]): FilterAction => ({
  type: 'ADD_MEDIA',
  payload: filter,
})

export const addTools = (filter: SingleFilter[]): FilterAction => ({
  type: 'ADD_TOOLS',
  payload: filter,
})

export const termMedia = (term: string): FilterAction => ({
  type: 'TERM_MEDIA',
  payload: term,
})

export const termTools = (term: string): FilterAction => ({
  type: 'TERM_TOOLS',
  payload: term,
})

export const setSelectedTab = (tab: string): FilterAction => ({
  type: 'SET_SELECTED_TAB',
  payload: tab,
})

// reducer function
function reducer(state: FilterState, action: FilterAction) {
  switch (action.type) {
    case 'ADD_MEDIA':
      return {
        ...state,
        mediaFilter: action.payload,
      }
    case 'ADD_TOOLS':
      return {
        ...state,
        toolsFilter: action.payload,
      }
    case 'TERM_MEDIA':
      return {
        ...state,
        mediaTerm: action.payload,
      }
    case 'TERM_TOOLS':
      return {
        ...state,
        toolsTerm: action.payload,
      }
    case 'SET_SELECTED_TAB':
      return {
        ...state,
        selectedTab: action.payload,
      }
    default:
      return state
  }
}

export default reducer

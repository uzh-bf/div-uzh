// Type definitions for content objects used across the site

export interface Blogpost {
  slug: string // identifier_field
  title: string
  subtitle: string
  name: string
  company: string
  link: string
  image: string
  order?: number | null
}

export interface TextBlockSimpleSite {
  title: string
  order: number
  content: string
}
export interface MultiColumnBlockSimpleSite {
  title: string
  order: number
  elements_content: {
    title: string
    link?: string | null
    description: string
  }[]
}
export interface GridBlocksSimpleSite {
  title: string
  order: number
  gridElements: {
    name: string
    description: string
  }[]
}
export interface SimpleSite {
  name: string // identifier_field
  title: string
  subtitle: string
  textBlocks?: TextBlockSimpleSite[] | null
  multiColumnBlocks?: MultiColumnBlockSimpleSite[] | null
  gridBlocks?: GridBlocksSimpleSite[] | null
  showContactHint: 'true' | 'false'
  showBackButton: 'true' | 'false'
}

export interface MediaFilterCategory {
  name: string // identifier_field
  display_name: string
  mainfilter: boolean
  orConnection: boolean
}

export interface MediaFilter {
  name: string // identifier_field
  display_name: string
  filterCategory: string // relation to MediaFilterCategory.name
}

export interface ToolFilterCategory {
  name: string // identifier_field
  display_name: string
  mainfilter: boolean
  orConnection: boolean
}

export interface ToolFilter {
  name: string // identifier_field
  display_name: string
  filterCategory: string // relation to ToolFilterCategory.name
}

export interface MediaPage {
  title: string // name in config
  subtitle: string
  mediatype: string
  style: 'Ausgefallen' | 'Klassisch' | 'Modern' | 'Striking' | 'Classic'
  selection: string
  pricing: string
  license: 'Kostenlos' | 'Kostenpflichtig' | 'Free' | 'Paid'
  link: string
  image: string
  filterAttributes: string[] | null // relation to MediaFilter.name (multiple)
}

export interface ToolPage {
  title: string // name in config
  subtitle: string
  complexity: string
  platforms: ('macOS' | 'Windows' | 'Linux' | 'iOS' | 'Android')[] | null
  pricing: string
  interactiveOutput: string
  edulicense: string
  dataLocation: string
  softwaretype:
    | ('Online-Tool' | 'Software / App' | 'Code-basiert' | 'Code-Based')[]
    | null
  link: string
  image: string
  filterAttributes: string[] | null // relation to ToolFilter.name (multiple)
  aiCapabilities?: string | null
  dataPrivacy?: string | null
  aiHosting?: string[] | null
}

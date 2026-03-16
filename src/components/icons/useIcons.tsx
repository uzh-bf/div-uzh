import { useMemo } from 'react'
import useTranslations from '../../lib/useTranslations'

// add type declaration for require.context
declare const require: {
  context: (
    directory: string,
    useSubdirectories: boolean,
    regExp: RegExp
  ) => {
    keys(): string[]
    (id: string): any
  }
}

export interface IconProps {
  id: string
  fill?: string
}

export type IconCategory =
  | 'teaching'
  | 'finance'
  | 'environment'
  | 'digital'
  | 'communication'
  | 'people'
  | 'general'

export interface IconBundleObject {
  id: string
  name: string
  category: IconCategory
  icon: (id: string, color?: string) => React.ReactNode
}

export type UseIconsOptions = {
  category?: IconCategory | 'all'
}

type IconComponent = React.ComponentType<IconProps>

// use require.context to get all icon files
const iconContext = require.context('./collection', false, /\.tsx$/)

// process all icon files
const iconComponents: Record<string, IconComponent> = {}
iconContext.keys().forEach((key) => {
  // extract the filename without extension
  const iconName = key.replace(/^\.\//, '').replace(/\.tsx$/, '')

  // get the corresponding component
  iconComponents[iconName] = iconContext(key).default as IconComponent
})

const ICON_CATEGORY_BY_ID: Partial<Record<string, IconCategory>> = {
  // Teaching & Learning
  lecture: 'teaching',
  lecture2: 'teaching',
  lecture3: 'teaching',
  lecture4: 'teaching',
  students: 'teaching',
  professors: 'teaching',
  professors2: 'teaching',
  scholar: 'teaching',
  individualWork: 'teaching',
  groupWork: 'teaching',
  studies: 'teaching',
  studyTrip: 'teaching',
  books: 'teaching',
  learningObjectives: 'teaching',
  evaluationSurvey: 'teaching',
  examinationModePresence: 'teaching',
  examinationModeRemote: 'teaching',
  gameBasedLearning: 'teaching',
  gamification: 'teaching',
  presenceTeaching: 'teaching',
  presenceTeaching2: 'teaching',
  remoteTeaching: 'teaching',
  remoteTeaching2: 'teaching',
  hybridTeaching: 'teaching',
  hybridTeaching2: 'teaching',
  competency: 'teaching',
  research: 'teaching',

  // Finance & Economics
  assetPricing: 'finance',
  sharePrice: 'finance',
  sharePrice2: 'finance',
  portfolioManagement: 'finance',
  finance: 'finance',
  financeResearch: 'finance',
  bank: 'finance',
  bank2: 'finance',
  money: 'finance',
  performance: 'finance',
  insurance: 'finance',
  sustainableFinance: 'finance',
  riskManagement: 'finance',

  // Environment & Sustainability
  climateChange: 'environment',
  bioDiversity: 'environment',
  sustainability: 'environment',
  planetEarth: 'environment',
  tree: 'environment',
  water: 'environment',
  river: 'environment',
  mountain: 'environment',
  future: 'environment',
  generations1: 'environment',
  generations2: 'environment',
  generations3: 'environment',

  // Digital & Technology
  computing: 'digital',
  computer: 'digital',
  laptop: 'digital',
  smartphone: 'digital',
  tablet: 'digital',
  artificialIntelligence: 'digital',
  aiGeneratedContent: 'digital',
  chatbot: 'digital',
  cloud: 'digital',
  wifiSymbol: 'digital',
  network: 'digital',
  digitalSkills: 'digital',
  digitization: 'digital',
  media: 'digital',
  newsletter: 'digital',
  downloadButton: 'digital',
  accessibility: 'digital',

  // Communication & Collaboration
  communication: 'communication',
  collaboration: 'communication',
  feedback: 'communication',
  contact: 'communication',
  forum: 'communication',
  faq: 'communication',
  event: 'communication',
  calendar: 'communication',

  // People / Organisation / Generic
  employees: 'people',
  team: 'people',
  company: 'people',
  town: 'people',
  global: 'people',
  national: 'people',
  location: 'people',
  idea: 'people',
  innovation: 'people',
  vision: 'people',
  time: 'people',
  process: 'people',
  award: 'people',
  rating: 'people',
  handshake: 'people',
  professional: 'people',
}

function humanizeId(id: string): string {
  return id
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Za-z])([0-9]+)/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase())
}

function useIcons(options?: UseIconsOptions): IconBundleObject[] {
  const t = useTranslations()

  const categoryFilter = options?.category

  const allIcons = useMemo(() => {
    const result: IconBundleObject[] = []

    // process the icons into the required format
    Object.entries(iconComponents).forEach(([id, Component]) => {
      const key = `icons.single.${id}`
      const rawName = t(key)
      const name =
        rawName === key || rawName === 'Translation not found!'
          ? humanizeId(id)
          : rawName
      const category: IconCategory = ICON_CATEGORY_BY_ID[id] ?? 'general'

      result.push({
        id,
        name,
        category,
        icon: (iconId: string, color?: string) => (
          <Component id={iconId} fill={color} />
        ),
      })
    })

    return result.sort((a, b) => (a.id > b.id ? 1 : -1))
  }, [t])

  const icons = useMemo(() => {
    if (!categoryFilter || categoryFilter === 'all') return allIcons
    return allIcons.filter((icon) => icon.category === categoryFilter)
  }, [allIcons, categoryFilter])

  return icons
}

export default useIcons

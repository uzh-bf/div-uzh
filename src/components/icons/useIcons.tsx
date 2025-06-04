import dynamic from 'next/dynamic'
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

export interface IconBundleObject {
  id: string
  name: string
  icon: (id: string, color?: string) => React.ReactNode
}

export interface IconProps {
  id: string
  fill?: string
}

type IconComponent = React.ComponentType<IconProps>

// use require.context to get all icon files
const iconContext = require.context('./collection', false, /\.tsx$/)

// process all icon files
const iconComponents: Record<string, IconComponent> = {}
iconContext.keys().forEach((key) => {
  // extract the filename without extension
  const iconName = key.replace(/^\.\//, '').replace(/\.tsx$/, '')

  // create a dynamic component for this icon
  iconComponents[iconName] = dynamic(
    () => import(`./collection/${iconName}`).then((mod) => mod.default),
    { loading: () => null }
  ) as IconComponent
})

function useIcons({
  messages,
}: {
  messages: Record<string, any>
}): IconBundleObject[] {
  const t = useTranslations({ messages })

  const icons = useMemo(() => {
    const result: IconBundleObject[] = []

    // process the icons into the required format
    Object.entries(iconComponents).forEach(([id, Component]) => {
      result.push({
        id,
        name: t(`icons.single.${id}`),
        icon: (iconId: string, color?: string) => (
          <Component id={iconId} fill={color} />
        ),
      })
    })

    return result
  }, [t])

  return icons.sort((a, b) => (a.id > b.id ? 1 : -1))
}

export default useIcons

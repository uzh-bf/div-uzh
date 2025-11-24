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

  // get the corresponding component
  iconComponents[iconName] = iconContext(key).default as IconComponent
})

function humanizeId(id: string): string {
  return id
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Za-z])([0-9]+)/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase())
}

function useIcons(): IconBundleObject[] {
  const t = useTranslations()

  const icons = useMemo(() => {
    const result: IconBundleObject[] = []

    // process the icons into the required format
    Object.entries(iconComponents).forEach(([id, Component]) => {
      const key = `icons.single.${id}`
      const rawName = t(key)
      const name =
        rawName === key || rawName === 'Translation not found!'
          ? humanizeId(id)
          : rawName

      result.push({
        id,
        name,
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

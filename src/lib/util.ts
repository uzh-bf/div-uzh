import fs from 'fs'
import matter from 'gray-matter'
import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import { serialize } from 'next-mdx-remote/serialize'
import path from 'path'
import {
  Blogpost,
  MediaFilter,
  MediaFilterCategory,
  MediaPage,
  SimpleSite,
  ToolFilter,
  ToolFilterCategory,
  ToolPage,
} from './types'

export const DEFAULT_LANG = 'de'

// function to get the static props for a single file
export function getStaticProps(
  dir_name:
    | 'blogposts'
    | 'simplesites'
    | 'mediafiltercategories'
    | 'mediafilter'
    | 'toolfiltercategories'
    | 'toolfilter'
    | 'mediapages'
    | 'toolpages'
): ({ params }: { params: Record<string, string> }) => Promise<{
  props: {
    source: MDXRemoteSerializeResult
    blogpost?: Blogpost
    simplesite?: SimpleSite
    mediafiltercategory?: MediaFilterCategory
    mediafilter?: MediaFilter
    toolfiltercategory?: ToolFilterCategory
    toolfilter?: ToolFilter
    mediapage?: MediaPage
    toolpage?: ToolPage
    locale: string
    messages: Record<string, any>
  }
}> {
  return async ({ params }: { params: Record<string, string> }) => {
    const locale = params.locale || DEFAULT_LANG

    // load the content of i18n/de.ts or i18n/en.ts depending on the locale
    let messages = {}
    try {
      // dynamic import for the translation file
      const translationModule = await import(`../../i18n/${locale}.ts`)
      messages = translationModule.default
    } catch (error) {
      console.error(`Error loading translation file for ${locale}:`, error)
    }

    // get relevant markdown files with content
    const mdxPath = path.join(
      process.cwd(),
      `content/${dir_name ? `${dir_name}/` : ''}${params.slug}.${
        params.locale || DEFAULT_LANG
      }.mdx`
    )
    const source = fs.readFileSync(mdxPath)
    const { content, data } = matter(source)
    const mdxSource = await serialize(content)

    if (dir_name === 'blogposts') {
      const blogpost = data as Blogpost
      return {
        props: { source: mdxSource, blogpost, locale, messages },
      }
    }

    if (dir_name === 'simplesites') {
      const simplesite = data as SimpleSite
      return {
        props: { source: mdxSource, simplesite, locale, messages },
      }
    }

    if (dir_name === 'mediafiltercategories') {
      const mediafiltercategory = data as MediaFilterCategory
      return {
        props: {
          source: mdxSource,
          mediafiltercategory,
          locale,
          messages,
        },
      }
    }

    if (dir_name === 'mediafilter') {
      const mediafilter = data as MediaFilter
      return {
        props: { source: mdxSource, mediafilter, locale, messages },
      }
    }

    if (dir_name === 'toolfiltercategories') {
      const toolfiltercategory = data as ToolFilterCategory
      return {
        props: {
          source: mdxSource,
          toolfiltercategory,
          locale,
          messages,
        },
      }
    }

    if (dir_name === 'toolfilter') {
      const toolfilter = data as ToolFilter
      return {
        props: { source: mdxSource, toolfilter, locale, messages },
      }
    }

    if (dir_name === 'mediapages') {
      const mediapage = data as MediaPage
      return {
        props: { source: mdxSource, mediapage, locale, messages },
      }
    }

    if (dir_name === 'toolpages') {
      const toolpage = data as ToolPage
      return {
        props: { source: mdxSource, toolpage, locale, messages },
      }
    }

    if (dir_name === 'simplesites') {
      const simplesite = data as SimpleSite
      return {
        props: { source: mdxSource, simplesite, locale, messages },
      }
    }

    return {
      props: { source: mdxSource, locale, messages },
    }
  }
}

// return type for folder props querying
type StaticPropsFolder = {
  blogposts?: { source: MDXRemoteSerializeResult; blogpost: Blogpost }[]
  simplesites?: { source: MDXRemoteSerializeResult; simplesite: SimpleSite }[]
  mediafiltercategories?: {
    source: MDXRemoteSerializeResult
    mediafiltercategory: MediaFilterCategory
  }[]
  mediafilters?: {
    source: MDXRemoteSerializeResult
    mediafilter: MediaFilter
  }[]
  toolfiltercategories?: {
    source: MDXRemoteSerializeResult
    toolfiltercategory: ToolFilterCategory
  }[]
  toolfilters?: { source: MDXRemoteSerializeResult; toolfilter: ToolFilter }[]
  mediapages?: { source: MDXRemoteSerializeResult; mediapage: MediaPage }[]
  toolpages?: { source: MDXRemoteSerializeResult; toolpage: ToolPage }[]
  locale: string
  messages: Record<string, any>
}

// function to get the static props for the files in multipler folders at once
// the structured output returns an array of objects for each folder
export function getStaticPropsFolders(
  folders: (
    | 'blogposts'
    | 'simplesites'
    | 'mediafiltercategories'
    | 'mediafilter'
    | 'toolfiltercategories'
    | 'toolfilter'
    | 'mediapages'
    | 'toolpages'
  )[]
): ({ params }: { params?: Record<string, string> }) => Promise<{
  props: StaticPropsFolder
}> {
  return async ({ params }: { params?: Record<string, string> }) => {
    // load the content of i18n/de.ts or i18n/en.ts depending on the locale
    const locale = params?.locale ?? DEFAULT_LANG
    let messages = {}
    try {
      // dynamic import for the translation file
      const translationModule = await import(`../../i18n/${locale}.ts`)
      messages = translationModule.default
    } catch (error) {
      console.error(`Error loading translation file for ${locale}:`, error)
    }

    // initialize the props object
    const folderProps: StaticPropsFolder = {
      locale: params?.locale ?? DEFAULT_LANG,
      messages,
    }

    for (const folder of folders) {
      // check if the requested folder exists
      if (!fs.existsSync(`content/${folder}`)) {
        throw new Error(
          `The folder ${folder} does not exist. Please check the folder name.`
        )
      }

      // get all available files for this locale from the folder
      const fileSlugs = fs
        .readdirSync(`content/${folder}`)
        .filter((file) => {
          const fileLocale = file.split('.')[1]
          return fileLocale === folderProps.locale
        })
        .map((item) => item.split('.')[0])

      // iterate over all files and get the corresponding data
      for (const slug of fileSlugs) {
        const filePath = path.join(
          process.cwd(),
          `content/${folder}/${slug}.${folderProps.locale}.mdx`
        )

        try {
          const source = fs.readFileSync(filePath)
          const { content, data } = matter(source)
          const mdxSource = await serialize(content)

          // add the data to the folderProps object
          if (folder === 'blogposts') {
            folderProps.blogposts = [
              ...(folderProps.blogposts || []),
              { source: mdxSource, blogpost: data as Blogpost },
            ]
          } else if (folder === 'simplesites') {
            folderProps.simplesites = [
              ...(folderProps.simplesites || []),
              { source: mdxSource, simplesite: data as SimpleSite },
            ]
          } else if (folder === 'mediafiltercategories') {
            folderProps.mediafiltercategories = [
              ...(folderProps.mediafiltercategories || []),
              {
                source: mdxSource,
                mediafiltercategory: data as MediaFilterCategory,
              },
            ]
          } else if (folder === 'mediafilter') {
            folderProps.mediafilters = [
              ...(folderProps.mediafilters || []),
              { source: mdxSource, mediafilter: data as MediaFilter },
            ]
          } else if (folder === 'toolfiltercategories') {
            folderProps.toolfiltercategories = [
              ...(folderProps.toolfiltercategories || []),
              {
                source: mdxSource,
                toolfiltercategory: data as ToolFilterCategory,
              },
            ]
          } else if (folder === 'toolfilter') {
            folderProps.toolfilters = [
              ...(folderProps.toolfilters || []),
              { source: mdxSource, toolfilter: data as ToolFilter },
            ]
          } else if (folder === 'mediapages') {
            folderProps.mediapages = [
              ...(folderProps.mediapages || []),
              { source: mdxSource, mediapage: data as MediaPage },
            ]
          } else if (folder === 'toolpages') {
            folderProps.toolpages = [
              ...(folderProps.toolpages || []),
              { source: mdxSource, toolpage: data as ToolPage },
            ]
          }
        } catch (error) {
          throw new Error(
            `Error reading file ${slug}.${folderProps.locale}.mdx: ${error}`
          )
        }
      }
    }

    return {
      props: folderProps,
    }
  }
}

export function getStaticPropsLocale() {
  return async ({ params }: { params?: Record<string, string> } = {}) => {
    // load the content of i18n/de.ts or i18n/en.ts depending on the locale
    const locale = params?.locale ?? DEFAULT_LANG
    let messages = {}
    try {
      // dynamic import for the translation file
      const translationModule = await import(`../../i18n/${locale}.ts`)
      messages = translationModule.default
    } catch (error) {
      console.error(`Error loading translation file for ${locale}:`, error)
    }

    return {
      props: { messages, locale: params?.locale ?? DEFAULT_LANG },
    }
  }
}

export function getStaticPaths(dir_name: string) {
  return async () => {
    const paths = fs
      .readdirSync(path.join(process.cwd(), `content/${dir_name}/`))
      .filter((p) => /\.mdx?$/.test(p))
      .map((p) => p.replace(/\.mdx?$/, '').split('.'))
      .map(([slug, locale]) => ({ params: { slug, locale } }))
    return { paths, fallback: false }
  }
}

export function getStaticPathsSingleSite() {
  return async () => ({
    paths: [{ params: { locale: 'de' } }, { params: { locale: 'en' } }],
    fallback: false,
  })
}

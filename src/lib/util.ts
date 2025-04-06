/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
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
    | 'toolpages',
  multipleLanguages: boolean
): ({ params }: { params: Record<string, string> }) => Promise<{
  props: {
    source: MDXRemoteSerializeResult
    language: string
    blogpost?: Blogpost
    simplesite?: SimpleSite
    mediafiltercategory?: MediaFilterCategory
    mediafilter?: MediaFilter
    toolfiltercategory?: ToolFilterCategory
    toolfilter?: ToolFilter
    mediapage?: MediaPage
    toolpage?: ToolPage
  }
}> {
  return async ({ params }: { params: Record<string, string> }) => {
    let language = ''
    if (multipleLanguages === false) {
      language = DEFAULT_LANG
    } else {
      language = params.lang
    }

    const mdxPath = path.join(
      process.cwd(),
      `content/${dir_name ? `${dir_name}/` : ''}${params.slug}.${
        params.lang || DEFAULT_LANG
      }.mdx`
    )
    const source = fs.readFileSync(mdxPath)
    const { content, data } = matter(source)
    const mdxSource = await serialize(content)

    if (dir_name === 'blogposts') {
      const blogpost = data as Blogpost
      return {
        props: { source: mdxSource, blogpost, language },
      }
    }

    if (dir_name === 'simplesites') {
      const simplesite = data as SimpleSite
      return {
        props: { source: mdxSource, simplesite, language },
      }
    }

    if (dir_name === 'mediafiltercategories') {
      const mediafiltercategory = data as MediaFilterCategory
      return {
        props: {
          source: mdxSource,
          mediafiltercategory,
          language,
        },
      }
    }

    if (dir_name === 'mediafilter') {
      const mediafilter = data as MediaFilter
      return {
        props: { source: mdxSource, mediafilter, language },
      }
    }

    if (dir_name === 'toolfiltercategories') {
      const toolfiltercategory = data as ToolFilterCategory
      return {
        props: {
          source: mdxSource,
          toolfiltercategory,
          language,
        },
      }
    }

    if (dir_name === 'toolfilter') {
      const toolfilter = data as ToolFilter
      return {
        props: { source: mdxSource, toolfilter, language },
      }
    }

    if (dir_name === 'mediapages') {
      const mediapage = data as MediaPage
      return {
        props: { source: mdxSource, mediapage, language },
      }
    }

    if (dir_name === 'toolpages') {
      const toolpage = data as ToolPage
      return {
        props: { source: mdxSource, toolpage, language },
      }
    }

    if (dir_name === 'simplesites') {
      const simplesite = data as SimpleSite
      return {
        props: { source: mdxSource, simplesite, language },
      }
    }

    return {
      props: { source: mdxSource, language },
    }
  }
}

export function getStaticPaths(dir_name: string) {
  return async () => {
    const paths = fs
      .readdirSync(path.join(process.cwd(), `content/${dir_name}/`))
      .filter((p) => /\.mdx?$/.test(p))
      .map((p) => p.replace(/\.mdx?$/, '').split('.'))
      .map(([slug, lang]) => ({ params: { slug, lang } }))
    return { paths, fallback: false }
  }
}

// return type for folder props querying
type StaticPropsFolder = {
  language: string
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
  )[],
  dynamicLanguage: boolean // boolean to determine if the language should be obtained from the URL params or not
): ({ params }: { params: Record<string, string> }) => Promise<{
  props: StaticPropsFolder
}> {
  return async ({ params }: { params: Record<string, string> }) => {
    const folderProps: StaticPropsFolder = {
      language: dynamicLanguage ? params.lang : DEFAULT_LANG,
    }

    for (const folder of folders) {
      // check if the requested folder exists
      if (!fs.existsSync(`content/${folder}`)) {
        throw new Error(
          `The folder ${folder} does not exist. Please check the folder name.`
        )
      }

      // get all available files for this language from the folder
      const fileSlugs = fs
        .readdirSync(`content/${folder}`)
        .filter((file) => {
          const fileLanguage = file.split('.')[1]
          return fileLanguage === folderProps.language
        })
        .map((item) => item.split('.')[0])

      // iterate over all files and get the corresponding data
      for (const slug of fileSlugs) {
        const filePath = path.join(
          process.cwd(),
          `content/${folder}/${slug}.${folderProps.language}.mdx`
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
            `Error reading file ${slug}.${folderProps.language}.mdx: ${error}`
          )
        }
      }
    }

    return {
      props: folderProps,
    }
  }
}

export function getStaticPathsSingleSite() {
  return async () => ({
    paths: [{ params: { lang: 'de' } }, { params: { lang: 'en' } }],
    fallback: false,
  })
}

export function getStaticPropsLanguage() {
  return async ({ params }: { params: Record<string, string> }) => ({
    props: { language: params.lang },
  })
}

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

const DEFAULT_LANG = 'de'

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

// function allows to get Props from different folders with nested arrays
// sourceArr contains at index k (sourceArr[k]) an Array with all sources of files in folders[k]
// frontMatterArr contains at index k (frontMatter[k]) an Array with all frontMatters of files in folders[k]
// fileSlugs contains at index k (fileSlugs[k]) an Array with the Slugs of all files in folders[k]
export function getStaticPropsFolders(
  folders: Array<string>,
  multipleLanguages: boolean
) {
  return async ({ params }: { params: Record<string, string> }) => {
    let mdxSources = new Array()
    let dataHandles = new Array()
    let fileSlugs = new Array()

    let language: string
    if (multipleLanguages == true) {
      language = params.lang
    } else {
      language = DEFAULT_LANG
    }
    for (let k = 0; k < folders.length; k++) {
      let slugArr: string[]
      slugArr = []

      if (multipleLanguages == false) {
        slugArr = fs
          .readdirSync('content/' + folders[k])
          .filter((item) => {
            let copy = item
            if (copy.split('.')[1] == DEFAULT_LANG) return true
          })
          .map((item) => item.split('.')[0])
      } else {
        slugArr = fs
          .readdirSync('content/' + folders[k])
          .filter((item) => {
            let copy = item
            if (copy.split('.')[1] == language) return true
          })
          .map((item) => item.split('.')[0])
      }

      fileSlugs.splice(k, 1, slugArr)
      dataHandles[k] = new Array()
      mdxSources[k] = new Array()
      let fileMissing = []

      for (let i = 0; i < slugArr.length; i++) {
        let mdxPath = ''
        if (multipleLanguages == true) {
          mdxPath = path.join(
            process.cwd(),
            `content/${folders[k]}/${slugArr[i]}.${
              language || DEFAULT_LANG
            }.mdx`
          )
        } else {
          mdxPath = path.join(
            process.cwd(),
            `content/${folders[k]}/${slugArr[i]}.${DEFAULT_LANG}.mdx`
          )
        }

        let source: Buffer
        try {
          source = fs.readFileSync(mdxPath)
          fileMissing.push(false)
        } catch (e) {
          source = Buffer.from('no data available')
          fileMissing.push(true)
        }

        const { content, data } = matter(source)
        dataHandles[k].push(data)
        let temp2 = await serialize(content)
        mdxSources[k].push(temp2)
      }

      // throw error if no file was found
      if (fileMissing.some((e) => e === true)) {
        throw new Error(
          `Some of the files in the folder ${folders[k]} are missing. Please check the file names and the language suffixes.`
        )
      }
    }

    return {
      props: {
        sourceArr: mdxSources,
        frontMatterArr: dataHandles,
        filenames: fileSlugs,
        language,
      },
    }
  }
}

export function getStaticPathsSingleSite() {
  return async () => {
    return {
      paths: [{ params: { lang: 'de' } }, { params: { lang: 'en' } }],
      fallback: false,
    }
  }
}

export function getStaticPropsLanguage() {
  return async ({ params }: { params: Record<string, string> }) => {
    return { props: { language: params.lang } }
  }
}

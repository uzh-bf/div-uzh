import fs from 'fs'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import path from 'path'

const DEFAULT_LANG = 'de'

export function getStaticProps(dir_name: string, multipleLanguages: boolean) {
  return async ({ params }: { params: Record<string, string> }) => {
    let language = ''
    if (multipleLanguages == false) {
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
    return {
      props: { source: mdxSource, frontMatter: data, language: language },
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
    let fileMissingArr = new Array()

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
      fileMissingArr.push(fileMissing)
    }

    return {
      props: {
        sourceArr: mdxSources,
        frontMatterArr: dataHandles,
        filenames: fileSlugs,
        fileMissingArr: fileMissingArr,
        language: language,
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

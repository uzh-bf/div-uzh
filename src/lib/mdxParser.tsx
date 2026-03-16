import rehypeStringify from 'rehype-stringify'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'

function ParsedText({ content }: { content: string }) {
  const output = unified()
    .use(remarkParse, { commonmark: true })
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeStringify)
    .processSync(content).value

  return (
    <div className="parsed-text" dangerouslySetInnerHTML={{ __html: output }} />
  )
}

export default ParsedText

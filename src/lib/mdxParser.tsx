import React from 'react'
import parse from 'remark-parse'
import remark2react from 'remark-react'
import { unified } from 'unified'

function ParsedText({ content }: { content: string }) {
  const output = unified()
    .use(parse, { commonmark: true })
    .use(remark2react)
    .processSync(content).result as React.ReactNode

  return <>{output}</>
}

export default ParsedText

import parse from 'remark-parse'
import remark2react from 'remark-react'
import unified from 'unified'

interface ParsedTextProps {
  content: any
  color: string
}
export default function ParsedText({ content, color }: ParsedTextProps) {
  interface CustomLinkProps {
    href: string
    children: Array<String>
  }
  const CustomLink = ({ href, children }: CustomLinkProps) => {
    return (
      <a href={href} style={{ color: color }}>
        {children}
      </a>
    )
  }

  let output: any
  output = unified()
    .use(parse, { commonmark: true })
    .use(remark2react, { remarkReactComponents: { a: CustomLink } })
    .processSync(content).result
  return output
}

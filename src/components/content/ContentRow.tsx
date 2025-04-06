import de from 'hyphenated-de'
import React from 'react'
import Hyphenated from 'react-hyphen'

export interface ContentRowProps {
  description: string | React.ReactNode
  content: string | React.ReactNode
}

function ContentRow({ description, content }: ContentRowProps) {
  return (
    <div className="mt-10">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 text-left md:col-span-3 md:text-right">
          {description}
        </div>
        <div className="col-span-12 md:col-span-9">
          <Hyphenated language={de}>{content}</Hyphenated>
        </div>
      </div>
    </div>
  )
}

export default ContentRow

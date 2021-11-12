import { Typography } from '@material-ui/core'
import clsx from 'clsx'
import React from 'react'
import { pickColor } from '../../lib/colorPicker'

interface ContentBlock {
  title: string
  content: string
  imgSrc: string
  buttonText: string
  link: string
  imgContain: boolean
  newTab: boolean
}

const ContentBlock = ({
  title,
  content,
  imgSrc,
  buttonText,
  link,
  imgContain,
  newTab,
}: ContentBlock) => {
  const color = pickColor(title)

  return (
    <div
      className="border-2 border-solid rounded-md -mt-14 md:-mt-8"
      style={{ borderColor: color }}
    >
      <div className="flex flex-row max-w-6xl m-auto md:min-h-[350px] shadow-md">
        <div className="flex-1 w-1/2">
          <div className="p-4 md:p-8">
            <Typography variant="h2">{title}</Typography>
            {content && <p className="mt-4 prose md:prose-lg">{content}</p>}
            <Typography variant="subtitle1">
              <a
                href={link}
                rel="noopener noreferrer"
                target={newTab ? '_blank' : ''}
                style={{ color: color, textDecoration: 'none' }}
              >
                <b>&gt;</b> {buttonText}
              </a>
            </Typography>
          </div>
        </div>
        <div className="items-center flex-1 hidden w-1/2 md:flex justify-items-center">
          <img
            alt="ALT TODO"
            className={clsx(
              'w-full h-full opacity-90',
              imgContain ? 'object-contain' : 'object-cover'
            )}
            src={imgSrc}
          />
        </div>
      </div>
    </div>
  )
}

/*  <div>
      {title}, {content}, {imgSrc}
    </div>*/

export default ContentBlock

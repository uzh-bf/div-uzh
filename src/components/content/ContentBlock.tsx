import { Typography } from '@material-ui/core'
import clsx from 'clsx'
import React from 'react'
import { pickColor } from '../../lib/colorPicker'

interface ContentBlockProps {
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
}: ContentBlockProps) => {
  const color = pickColor(title)

  return (
    <div className="-mt-8 rounded-md md:-mt-0">
      <div className="m-auto flex max-w-6xl flex-row shadow-md md:min-h-[350px]">
        <div className="w-1/2 flex-1">
          <div className="p-4 md:p-8">
            <Typography variant="h2">{title}</Typography>
            {content && (
              <p className="prose md:prose-lg mb-1 mt-4">{content}</p>
            )}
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
        <div className="hidden w-1/2 flex-1 items-center justify-items-center md:flex">
          <img
            alt={`image for ${title}`}
            className={clsx(
              'h-full w-full opacity-90',
              imgContain ? 'object-contain' : 'object-cover'
            )}
            src={imgSrc}
          />
        </div>
      </div>
    </div>
  )
}

export default ContentBlock

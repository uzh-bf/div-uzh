import { Button } from '@material-ui/core'
import ArrowForwardIcon from '@material-ui/icons/ArrowForward'
import clsx from 'clsx'
import React from 'react'

interface ContentBlock {
  title: string
  content: string
  imgSrc: string
  buttonText: string
  link: string
  imgContain: boolean
}

const ContentBlock = ({
  title,
  content,
  imgSrc,
  buttonText,
  link,
  imgContain,
}: ContentBlock) => {
  return (
    <div className="py-4 -mt-8 md:py-4">
      <div className="flex flex-row max-w-6xl m-auto md:min-h-[350px] shadow-md">
        <div className="flex-1 w-1/2 bg-uzh-gray-20">
          <div className="p-8 md:p-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl">{title}</h1>
            {content && <p className="mt-4 prose md:prose-lg">{content}</p>}
            <a href={link} rel="noopener noreferrer" target="_blank">
              <Button className="mt-4" onClick={() => null}>
                <ArrowForwardIcon className="mr-1" />
                {buttonText}
              </Button>
            </a>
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

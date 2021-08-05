import { Button } from '@material-ui/core'
import Link from 'next/link'
import React from 'react'

interface LanguageButtonsProps {
  linkDE: string
  linkEN: string
  regex: RegExp
  show: boolean
}
const LanguageButtons = ({
  linkDE,
  linkEN,
  regex,
  show,
}: LanguageButtonsProps) => {
  const styling = (language: string) => {
    if (window.location.pathname.match(regex) != null) {
      //@ts-ignore
      return window.location.pathname.match(regex)[0] === '/' + language
        ? '0 1px 0 0 white'
        : ''
    } else {
      return ''
    }
  }
  if (show) {
    return (
      <>
        <Link href={linkDE}>
          <Button color="primary">
            <div
              style={{
                boxShadow: styling('de'),
              }}
            >
              de
            </div>
          </Button>
        </Link>
        <Link href={linkEN}>
          <Button color="primary">
            <div
              style={{
                boxShadow: styling('en'),
              }}
            >
              en
            </div>
          </Button>
        </Link>
      </>
    )
  } else {
    return <></>
  }
}

export default LanguageButtons

import { Typography } from '@material-ui/core'
import React from 'react'
import pickColor from '../../lib/colorPicker'

function Header({
  title,
  subtitle,
  language,
  showBackButton = false,
}: {
  title: string
  subtitle: string
  language: string
  showBackButton?: boolean
}) {
  const color = pickColor(title)
  return (
    <div className="mb-8 flex flex-col">
      {showBackButton ? (
        <Typography
          variant="subtitle1"
          style={{
            cursor: 'pointer',
            textDecoration: 'none',
            color: '#000000',
          }}
          onClick={() => {
            window.history.back()
          }}
          className="mb-0 self-end md:-mb-8"
        >
          <b>&lt;</b> {language === 'en' ? 'Back' : 'Zurück'}
        </Typography>
      ) : null}
      <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
        <div className="hidden md:col-span-3 md:block">
          <div
            className="relative w-full"
            style={{
              background: color,
              paddingTop: '100%',
            }}
          />
        </div>
        <div className="col-span-1 md:col-span-9">
          <Typography variant="h1">{title}</Typography>
          <Typography variant="subtitle1">{subtitle}</Typography>
        </div>
      </div>
    </div>
  )
}

export default Header

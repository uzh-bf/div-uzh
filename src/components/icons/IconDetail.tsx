import { Box, Grid2 } from '@mui/material'
import { useState } from 'react'
import { IconBundleObject } from './collection/useIcons'
import IconSettings, { iconId } from './IconSettings'

function IconDetail({
  icon,
  language,
}: {
  icon: IconBundleObject
  language: string
}) {
  const [size, setSize] = useState(256)
  const [format, setFormat] = useState('PNG')
  const [color, setColor] = useState('#000000')
  let iconName = ''
  let disclaimer: any

  if (language === 'en') {
    iconName = icon.nameEN
    disclaimer = (
      <div className="mb-4 w-full rounded-md border border-solid bg-yellow-100 p-2 font-serif text-sm">
        The copyright of the icons is held by the University of Zurich, Central
        Informatics, MELS/SIVIC and must be stated when used outside of teaching
        and research at the University of Zurich.
      </div>
    )
  } else {
    iconName = icon.name
    disclaimer = (
      <div className="-mt-4 mb-4 w-full rounded-md border border-solid bg-yellow-100 p-2 font-serif text-sm">
        Das Copyright der Icons liegt bei der Universität Zürich, Zentrale
        Informatik, MELS/SIVIC und muss bei einer Verwendung ausserhalb der
        Lehre und Forschung an der Universität Zürich angegeben werden.
      </div>
    )
  }

  // white needs a special background
  return (
    <Grid2 container spacing={2} className="px-5">
      <Grid2
        size={{
          xs: 12,
          sm: 12,
          md: 8,
          lg: 8,
        }}
      >
        <Box color={color === '#FFFFFF' ? '#A9A9A9' : undefined}>
          {icon.icon(color, iconId)}
        </Box>
      </Grid2>
      <Grid2
        size={{
          xs: 12,
          sm: 12,
          md: 4,
          lg: 4,
        }}
      >
        <IconSettings
          name={iconName}
          color={color}
          setColor={(newColor: string) => setColor(newColor)}
          format={format}
          setFormat={(newFormat: string) => setFormat(newFormat)}
          size={size}
          setSize={(newSize: number) => setSize(newSize)}
          language={language}
        />
      </Grid2>
      {disclaimer}
    </Grid2>
  )
}

export default IconDetail

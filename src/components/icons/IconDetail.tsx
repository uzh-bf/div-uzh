import { Box, Grid } from '@mui/material'
import { useState } from 'react'
import useTranslations from '../../lib/useTranslations'
import { IconBundleObject } from './collection/useIcons'
import IconSettings, { iconId } from './IconSettings'

function IconDetail({
  icon,
  messages,
  locale,
}: {
  icon: IconBundleObject
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })
  const [size, setSize] = useState(256)
  const [format, setFormat] = useState('PNG')
  const [color, setColor] = useState('#000000')

  // white needs a special background
  return (
    <Grid container spacing={2} className="px-5">
      <Grid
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
      </Grid>
      <Grid
        size={{
          xs: 12,
          sm: 12,
          md: 4,
          lg: 4,
        }}
      >
        <IconSettings
          name={locale === 'en' ? icon.nameEN : icon.name}
          color={color}
          setColor={(newColor: string) => setColor(newColor)}
          format={format}
          setFormat={(newFormat: string) => setFormat(newFormat)}
          size={size}
          setSize={(newSize: number) => setSize(newSize)}
          messages={messages}
        />
      </Grid>
      <div className="-mt-4 mb-4 w-full rounded-md border border-solid bg-yellow-100 p-2 font-serif text-sm">
        {t('icons.disclaimer')}
      </div>
    </Grid>
  )
}

export default IconDetail

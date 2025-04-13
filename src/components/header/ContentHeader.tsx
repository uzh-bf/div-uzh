import { Button, Typography } from '@mui/material'
import pickColor from '../../lib/colorPicker'
import useTranslations from '../../lib/useTranslations'

function Header({
  title,
  subtitle,
  messages,
  showBackButton = false,
}: {
  title: string
  subtitle: string
  messages: Record<string, any>
  showBackButton?: boolean
}) {
  const color = pickColor(title)
  const t = useTranslations({ messages })

  return (
    <div className="mt-14 mb-8 flex flex-col">
      {showBackButton ? (
        <Button
          onClick={() => window.history.back()}
          sx={{ textTransform: 'none' }}
          className="mb-0 flex cursor-pointer flex-row gap-1.5 self-end text-xl text-black md:-mb-8"
        >
          <b>&lt;</b> {t('back')}
        </Button>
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

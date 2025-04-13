import MenuIcon from '@mui/icons-material/Menu'
import { Box, Button, Drawer } from '@mui/material'
import { useState } from 'react'
import useTranslations from '../../lib/useTranslations'
import LanguageButtons from './LanguageButtons'
import MenuItemsDesktop from './MenuItemsDesktop'
import MenuItemsMobile from './MenuItemsMobile'

function PageMenu({
  link,
  messages,
  locale,
}: {
  link: string
  messages: Record<string, any>
  locale: string
}) {
  const [open, setOpen] = useState(false)
  const t = useTranslations({ messages })

  const linkItems: { text: string; link: string }[] = [
    { text: t('menu.toolbox'), link: '/' },
    { text: t('menu.icons'), link: '/uzh_icons' },
    { text: t('menu.visualizations'), link: '/visualizations' },
    { text: t('menu.lunchtalks'), link: '/lunchtalks' },
    { text: t('menu.about'), link: '/about' },
  ]

  return (
    <div>
      {/* desktop menu */}
      <div className="hidden lg:flex">
        <MenuItemsDesktop linkItems={linkItems} locale={locale} />
        <LanguageButtons link={link} locale={locale} isMobile={false} />
      </div>

      {/* mobile menu */}
      <div className="block lg:hidden">
        <Button onClick={() => setOpen(true)}>
          <MenuIcon color="primary" />
        </Button>
        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
          <MenuItemsMobile linkItems={linkItems} toggleDrawer={setOpen} />
          <Box className="float-right" onClick={() => setOpen(false)}>
            <LanguageButtons isMobile link={link} locale={locale} />
          </Box>
        </Drawer>
      </div>
    </div>
  )
}

export default PageMenu

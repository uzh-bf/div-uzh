import { Box, Button, Drawer } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import React from 'react'
import LanguageButtons from './LanguageButtons'
import MenuItemsDesktop from './MenuItemsDesktop'
import MenuItemsMobile from './MenuItemsMobile'

function PageMenu({
  linkDE,
  linkEN,
  language,
}: {
  linkDE: string
  linkEN: string
  language: string
}) {
  const linkItems: { key: string; link: string }[] =
    language === 'en'
      ? [
          { key: 'Toolbox', link: '/en' },
          { key: 'Icons', link: '/en/uzh_icons' },
          { key: 'Visualizations', link: '/en/visualizations' },
          { key: 'Lunchtalks', link: '/en/lunchtalks' },
          { key: 'About div', link: '/en/about' },
        ]
      : [
          { key: 'Werkzeugkasten', link: '/de' },
          { key: 'Icons', link: '/de/uzh_icons' },
          { key: 'Visualisierungen', link: '/de/visualizations' },
          { key: 'Lunchtalks', link: '/de/lunchtalks' },
          { key: 'Über div', link: '/de/about' },
        ]

  const [open, setOpen] = React.useState(false)

  return (
    <div>
      {/* desktop menu */}
      <div className="hidden lg:flex">
        <MenuItemsDesktop linkItems={linkItems} />
        <LanguageButtons
          linkDE={linkDE}
          linkEN={linkEN}
          language={language}
          isMobile={false}
        />
      </div>

      {/* mobile menu */}
      <div className="block lg:hidden">
        <Button onClick={() => setOpen(true)}>
          <MenuIcon color="primary" />
        </Button>
        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
          <MenuItemsMobile linkItems={linkItems} toggleDrawer={setOpen} />
          <Box className="float-right" onClick={() => setOpen(false)}>
            <LanguageButtons
              isMobile
              linkDE={linkDE}
              linkEN={linkEN}
              language={language}
            />
          </Box>
        </Drawer>
      </div>
    </div>
  )
}

export default PageMenu

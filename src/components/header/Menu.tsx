import { Box, Button, Drawer, MenuItem, Typography } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import Link from 'next/link'
import React from 'react'
import LanguageButtons from './LanguageButtons'

interface PageMenuProps {
  language: string
  isMobile: boolean
  linkDE: string
  linkEN: string
  regexDE: RegExp
  regexEN: RegExp
}
const PageMenu = ({
  linkDE,
  linkEN,
  regexDE,
  regexEN,
  language,
  isMobile,
}: PageMenuProps) => {
  let linkItems = []
  let regex = new RegExp('')

  if (language === 'en') {
    linkItems = [
      { key: 'Toolbox', link: '/en' },
      { key: 'Icons', link: '/en/uzh_icons' },
      { key: 'Visualizations', link: '/en/visualizations' },
      { key: 'Lunchtalks', link: '/en/lunchtalks' },
      { key: 'About div', link: '/en/about' },
    ]
    regex = regexEN
  } else {
    linkItems = [
      { key: 'Werkzeugkasten', link: '/de' },
      { key: 'Icons', link: '/de/uzh_icons' },
      { key: 'Visualisierungen', link: '/de/visualizations' },
      { key: 'Lunchtalks', link: '/de/lunchtalks' },
      { key: 'Über div', link: '/de/about' },
    ]
    regex = regexDE
  }

  const [open, setOpen] = React.useState(false)

  const toggleDrawer = (open: any) => (event: any) => {
    if (
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return
    }
    setOpen(open)
  }

  if (!isMobile) {
    return (
      <Box display="flex">
        <MenuItemsDesktop linkItems={linkItems} />
        <LanguageButtons
          linkDE={linkDE}
          linkEN={linkEN}
          regex={regex}
          language={language}
          isMobile={isMobile}
        />
      </Box>
    )
  } else {
    return (
      <div>
        <Button onClick={toggleDrawer(true)}>
          <MenuIcon color="primary" />
        </Button>
        <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
          <MenuItemsMobile linkItems={linkItems} toggleDrawer={toggleDrawer} />
          <div
            style={{ float: 'right', marginTop: 20 }}
            onClick={toggleDrawer(false)}
          >
            <LanguageButtons
              linkDE={linkDE}
              linkEN={linkEN}
              regex={regex}
              language={language}
              isMobile={isMobile}
            />
          </div>
        </Drawer>
      </div>
    )
  }
}

interface DesktopItems {
  linkItems: any
}
const MenuItemsDesktop = ({ linkItems }: DesktopItems) => {
  return linkItems.map((item: any) => (
    <Link href={item.link}>
      <Box marginLeft="20px" key={item.key}>
        <MenuItem
          style={{
            boxShadow:
              window.location.pathname === item.link ||
              window.location.pathname === '/en' + item.link ||
              window.location.pathname === '/de' + item.link ||
              ((window.location.pathname === '/de' || // trailing slash is omitted by the browser, if the language prefix is present
                window.location.pathname === '/en') &&
                item.link === '/')
                ? '0 1px 0 0 white'
                : '',
          }}
        >
          <Typography color="primary">{item.key}</Typography>
        </MenuItem>
      </Box>
    </Link>
  ))
}

interface MobileItems {
  linkItems: any
  toggleDrawer: any
}

const MenuItemsMobile = ({ linkItems, toggleDrawer }: MobileItems) => {
  return linkItems.map((item: any) => (
    <Link href={item.link}>
      <Box key={item.key}>
        <MenuItem
          onClick={toggleDrawer(false)}
          style={{
            color: 'black',
            boxShadow:
              window.location.pathname == item.link ? '0 1px 0 0 black' : '',
          }}
        >
          <Typography>{item.key}</Typography>
        </MenuItem>
      </Box>
    </Link>
  ))
}

export default PageMenu

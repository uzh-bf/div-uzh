import { Box, Button, Drawer, MenuItem, Typography } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import Link from 'next/link'
import React from 'react'
import { useMobileSizeCheck } from '../../hooks/MobileSizeHook'

interface PageMenuProps {
  language: string
}
const PageMenu = ({ language }: PageMenuProps) => {
  let linkItems = []

  if (language === 'en') {
    linkItems = [
      { key: 'Toolbox', link: '/en' },
      { key: 'Icons', link: '/en/uzh_icons' },
      { key: 'Lunchtalks', link: '/en/lunchtalks' },
      { key: 'About div', link: '/en/about' },
    ]
  } else {
    linkItems = [
      { key: 'Werkzeugkasten', link: '/de' },
      { key: 'Icons', link: '/de/uzh_icons' },
      { key: 'Lunchtalks', link: '/de/lunchtalks' },
      { key: 'Über div', link: '/de/about' },
    ]
  }

  const isMobile = useMobileSizeCheck()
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
        <Link href={item.link}>
          <Typography color="primary">{item.key}</Typography>
        </Link>
      </MenuItem>
    </Box>
  ))
}

interface MobileItems {
  linkItems: any
  toggleDrawer: any
}

const MenuItemsMobile = ({ linkItems, toggleDrawer }: MobileItems) => {
  return linkItems.map((item: any) => (
    <Box key={item.key}>
      <MenuItem
        onClick={toggleDrawer(false)}
        style={{
          color: 'black',
          boxShadow:
            window.location.pathname == item.link ? '0 1px 0 0 black' : '',
        }}
      >
        <Link href={item.link}>
          <Typography>{item.key}</Typography>
        </Link>
      </MenuItem>
    </Box>
  ))
}

export default PageMenu

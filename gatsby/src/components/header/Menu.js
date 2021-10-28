import React from 'react'
import { Link } from 'gatsby'
import { useMobileSizeCheck } from '../../hooks/MobileSizeHook'

import MenuIcon from '@material-ui/icons/Menu'
import { Box, Button, Drawer, MenuItem, Typography } from '@material-ui/core'

function PageMenu() {
  const isMobile = useMobileSizeCheck()
  const [open, setOpen] = React.useState(false)

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return
    }

    setOpen(open)
  }

  if (!isMobile) {
    return <Box display="flex">{createMenuItemsDesktop(getLinkItems())}</Box>
  } else {
    return (
      <div>
        <Button onClick={toggleDrawer(true)}>
          <MenuIcon color="primary" />
        </Button>
        <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
          {createMenuItemsMobile(getLinkItems())}
        </Drawer>
      </div>
    )
  }

  function createMenuItemsDesktop(linkItems) {
    return linkItems.map((item) => (
      <Box marginLeft="20px" key={item.key}>
        <MenuItem
          component={Link}
          to={item.link}
          activeStyle={{ boxShadow: '0 1px 0 0 white' }}
        >
          <Typography color="primary">{item.key}</Typography>
        </MenuItem>
      </Box>
    ))
  }

  function createMenuItemsMobile(linkItems) {
    return linkItems.map((item) => (
      <Box key={item.key}>
        <MenuItem
          onClick={toggleDrawer(false)}
          component={Link}
          to={item.link}
          activeStyle={{ boxShadow: '0 1px 0 0 black' }}
        >
          {item.key}
        </MenuItem>
      </Box>
    ))
  }
}

function getLinkItems() {
  return [
    {
      key: 'Werkzeugkasten',
      link: '/',
    },
    {
      key: 'Icons',
      link: '/uzh_icons',
    },
    {
      key: 'Lunchtalks',
      link: '/lunchtalks',
    },
    {
      key: 'Über div',
      link: '/about',
    },
  ]
}

export default PageMenu

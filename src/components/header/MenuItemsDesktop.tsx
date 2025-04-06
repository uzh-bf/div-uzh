import { Box, MenuItem, Typography } from '@material-ui/core'
import Link from 'next/link'
import React from 'react'

function MenuItemsDesktop({
  linkItems,
}: {
  linkItems: { key: string; link: string }[]
}) {
  return (
    <>
      {linkItems.map((item: any) => (
        <Link passHref href={item.link} key={`desktop-item-${item.link}`}>
          <Box marginLeft="20px" key={item.key}>
            <MenuItem
              style={{
                boxShadow:
                  window.location.pathname === item.link ||
                  window.location.pathname === `/en${item.link}` ||
                  window.location.pathname === `/de${item.link}` ||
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
      ))}
    </>
  )
}

export default MenuItemsDesktop

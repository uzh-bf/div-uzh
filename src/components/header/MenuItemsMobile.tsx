import { Box, MenuItem, Typography } from '@material-ui/core'
import Link from 'next/link'
import React, { Dispatch, SetStateAction } from 'react'

function MenuItemsMobile({
  linkItems,
  toggleDrawer,
}: {
  linkItems: { key: string; link: string }[]
  toggleDrawer: Dispatch<SetStateAction<boolean>>
}) {
  return (
    <>
      {linkItems.map((item: any) => (
        <Link passHref href={item.link} key={`mobile-item-${item.link}`}>
          <Box key={item.key}>
            <MenuItem
              onClick={() => toggleDrawer(false)}
              style={{
                color: 'black',
                boxShadow:
                  window.location.pathname === item.link
                    ? '0 1px 0 0 black'
                    : '',
              }}
            >
              <Typography>{item.key}</Typography>
            </MenuItem>
          </Box>
        </Link>
      ))}
    </>
  )
}

export default MenuItemsMobile

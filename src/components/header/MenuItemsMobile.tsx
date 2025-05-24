import { Box, MenuItem, Typography } from '@mui/material'
import Link from 'next/link'
import { Dispatch, SetStateAction } from 'react'

function MenuItemsMobile({
  menuItems,
  toggleDrawer,
  locale,
}: {
  menuItems: { text: string; link: string }[]
  toggleDrawer: Dispatch<SetStateAction<boolean>>
  locale: string
}) {
  return (
    <>
      {menuItems.map((item) => (
        <Link
          passHref
          href={`/${locale}${item.link}`}
          key={`mobile-item-${item.link}`}
          legacyBehavior
        >
          <Box>
            <MenuItem
              onClick={() => toggleDrawer(false)}
              style={{
                color: 'black',
                boxShadow:
                  window.location.pathname === item.link ||
                  (window.location.pathname.length === 3
                    ? item.link === '/'
                    : item.link !== '/' &&
                      window.location.pathname.includes(item.link))
                    ? '0 1px 0 0 black'
                    : '',
              }}
            >
              <Typography>{item.text}</Typography>
            </MenuItem>
          </Box>
        </Link>
      ))}
    </>
  )
}

export default MenuItemsMobile

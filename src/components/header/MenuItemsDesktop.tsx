import { Box, MenuItem, Typography } from '@mui/material'
import Link from 'next/link'

function MenuItemsDesktop({
  linkItems,
  locale,
}: {
  linkItems: { text: string; link: string }[]
  locale: string
}) {
  return linkItems.map((item) => (
    <Link
      passHref
      href={`/${locale}${item.link}`}
      key={`desktop-item-${item.link}`}
      legacyBehavior
    >
      <Box marginLeft="20px">
        <MenuItem
          style={{
            boxShadow:
              window.location.pathname === item.link ||
              (window.location.pathname.length === 3
                ? item.link === '/'
                : item.link !== '/' &&
                  window.location.pathname.includes(item.link))
                ? '0 1px 0 0 white'
                : '',
          }}
        >
          <Typography color="primary">{item.text}</Typography>
        </MenuItem>
      </Box>
    </Link>
  ))
}

export default MenuItemsDesktop

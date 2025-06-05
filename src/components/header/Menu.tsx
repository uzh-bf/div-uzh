import MenuIcon from '@mui/icons-material/Menu'
import { Box, Button, Drawer } from '@mui/material'
import { useState } from 'react'
import useMenuItems from '../../lib/useMenuItems'
import LanguageButtons from './LanguageButtons'
import MenuItemsDesktop from './MenuItemsDesktop'
import MenuItemsMobile from './MenuItemsMobile'

function PageMenu({ link }: { link: string }) {
  const [open, setOpen] = useState(false)
  const menuItems = useMenuItems()

  return (
    <div>
      {/* desktop menu */}
      <div className="hidden lg:flex">
        <MenuItemsDesktop menuItems={menuItems} />
        <LanguageButtons isMobile={false} link={link} />
      </div>

      {/* mobile menu */}
      <div className="block lg:hidden">
        <Button onClick={() => setOpen(true)}>
          <MenuIcon color="primary" />
        </Button>
        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
          <MenuItemsMobile menuItems={menuItems} toggleDrawer={setOpen} />
          <Box className="float-right" onClick={() => setOpen(false)}>
            <LanguageButtons isMobile link={link} />
          </Box>
        </Drawer>
      </div>
    </div>
  )
}

export default PageMenu

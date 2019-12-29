import React from "react"
import { Link } from "gatsby"
import { useMobileSizeCheck } from "../../hooks/MobileSizeHook"

import MenuIcon from "@material-ui/icons/Menu"
import { Box, Button, Menu, MenuItem, Typography } from "@material-ui/core"

function DesktopMenu() {
  const isMobile = useMobileSizeCheck()

  if (!isMobile) {
    return (
      <Box display="flex">
        {createMenuItemsDesktop(getLinkItems())}
      </Box>
    )
  } else {
    return ""
  }

  function createMenuItemsDesktop(linkItems) {
    return linkItems.map(item => (
        <Box marginRight="5px">
          <Link to={item.link} style={{ textDecoration: "none" }}>
            <Typography variant="subtitle1" color="primary">{item.key}</Typography>
          </Link>
        </Box>
      ),
    )
  }

}


function MobileMenu(props) {
  const isMobile = useMobileSizeCheck();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  if (isMobile) {
    return (
      <div>
        <Button aria-controls="simple-menu" aria-haspopup="true" onClick={handleClick}>
          <MenuIcon color="primary"/>
        </Button>
        <Menu
          id="simple-menu"
          anchorEl={anchorEl}
          keepMounted
          open={Boolean(anchorEl)}
          onClose={handleClose}
        >
          {createMenuItemsMobile(getLinkItems())}
        </Menu>
    </div>
    )
  } else {
    return "";
  }

  function createMenuItemsMobile(linkItems) {
    return linkItems.map(item => (
        <MenuItem onClick={handleClose}>
          <Link to={item.link} style={{ textDecoration: "none" }}>
            <Typography variant="subtitle1">{item.key}</Typography>
          </Link>
        </MenuItem>
      ),
    )
  }
}

function getLinkItems() {
  return [
    {
      key: "Werkzeugkaster",
      link: "/",
    },
    {
      key: "Lunchtalks",
      link: "/lunchtalks",
    },
    {
      key: "Über div",
      link: "/about",
    },
  ];
}

export { MobileMenu, DesktopMenu }
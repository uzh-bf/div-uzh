import React from "react"
import { Link } from "gatsby"
import { useTranslation } from "react-i18next"
import { useMobileSizeCheck } from "../../hooks/MobileSizeHook";

import MenuIcon from '@material-ui/icons/Menu';
import { Box, Typography, Button, Menu, MenuItem } from '@material-ui/core';

function DesktopMenu(props) {
  const { t } = useTranslation();
  const isMobile = useMobileSizeCheck();

  if (!isMobile) {
    return (
      <Box display="flex">
        { createMenuItemsDesktop(getLinkItems(), t) }
      </Box>
    );
  } else {
    return "";
  }

  function createMenuItemsDesktop(linkItems, t) {
    return linkItems.map(item => (
        <Box marginRight="5px">
          <Link to={ item.link } style={{ textDecoration:"none" }}>
            <Typography variant="subtitle1" color="primary">{ t(item.key) }</Typography>
          </Link>
        </Box>
      )
    );
  }

}


function MobileMenu(props) {
  const { t } = useTranslation();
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
          { createMenuItemsMobile(getLinkItems(), t) }
        </Menu>
    </div>
    )
  } else {
    return "";
  }

  function createMenuItemsMobile(linkItems, t) {
    return linkItems.map(item => (
        <MenuItem onClick={handleClose}>
          <Link to={ item.link } style={{ textDecoration:"none" }}>
            <Typography variant="subtitle1">{ t(item.key) }</Typography>
          </Link>
        </MenuItem>
      )
    );
  }
}

function getLinkItems() {
  return [ 
    {
      key:"toolbox",
      link:"/"
    },
    {
      key:"lunchtalks",
      link:"/lunchtalks"
    },
    {
      key:"about",
      link:"/about"
    } 
  ];
}

export { MobileMenu, DesktopMenu }
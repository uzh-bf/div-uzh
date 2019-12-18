import React from "react"
import { Link } from "gatsby"
import { useTranslation } from "react-i18next"
import { useMobileSizeCheck } from "../../hooks/MobileSizeHook";

import MenuIcon from '@material-ui/icons/Menu';
import { Box, Typography, Button, Menu, MenuItem } from '@material-ui/core';

function ResponsiveMenu(props) {
  const { t } = useTranslation();
  const isMobile = useMobileSizeCheck();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const linkItems = [ 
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
          { createMenuItemsMobile(linkItems, t) }
        </Menu>
    </div>
    )
  } else {
    return (
      <Box display="flex">
        { createMenuItemsDesktop(linkItems, t) }
      </Box>
    );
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

export default ResponsiveMenu
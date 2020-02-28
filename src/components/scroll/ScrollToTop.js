import React, { useEffect, useState } from "react"
import { Box, Fab, Grow } from "@material-ui/core"
import ExpandLessOutlinedIcon from "@material-ui/icons/ExpandLessOutlined"

function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  let toggleVisibility = () => {
    window.pageYOffset > 300 ? setVisible(true) : setVisible(false)
  }
  let scrollToTop = () => () => window.scrollTo({ top: 0, behavior: "smooth" })
  useEffect(() => {
    document.addEventListener("scroll", () => toggleVisibility())
  })

  if (visible) {
    return (
      <Grow in={true} mountOnEnter unmountOnExit>
        <Box style={{ position: "fixed", bottom: "2rem", right: "2rem", cursor: "pointer" }}>
          <Fab onClick={scrollToTop()} variant="contained" color="secondary" style={{ borderRadius: 0 }}>
            <ExpandLessOutlinedIcon/>
          </Fab>
        </Box>
      </Grow>
    )
  } else {
    return (<></>)
  }
}

export default ScrollToTop
import React from "react"
import { Link } from "gatsby"
import { Box, Chip, Typography } from "@material-ui/core"
import PageMenu from "./Menu"

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function Header(props) {
  return (
    <Box marginTop='20px'>
      <Box display="flex" marginBottom="30px">
        <Chip style={{ borderRadius: "8px" }} label={props.tag} variant="outlined" color="primary"/>
        <Box flexGrow={1}/>
        <PageMenu/>
      </Box>
      <Box marginBottom="20px">
        <Link to="/" style={{ textDecoration: "none" }}>
          <Typography variant="h1" color="primary">Digitale Visualisierung</Typography>
        </Link>
      </Box>
      <Typography variant="subtitle1" color="primary">Tools und Medien für die Lehre</Typography>
    </Box>
  )
}

export default Header
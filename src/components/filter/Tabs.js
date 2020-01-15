import React from "react"
import { Box, Button } from "@material-ui/core"

function OwnTabs(props) {
  const [currentTab, setCurrentTab] = React.useState("Medien")
  const handleOnClick = (tab) => event => {
    if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
      return
    }
    setCurrentTab(tab)
  }

  let tabs = props.tabs
  return (
    <>
      <Box display="flex">
        {createTabHeads(tabs)}
      </Box>
      {tabs[currentTab]}
    </>
  )

  function createTabHeads(tabs) {
    return Object.keys(tabs).map(name => {
        let nameString = name.toString()
        return (
          <Box style={nameString === currentTab ? { background: "white" } : { background: "#F088A5" }} flex="1">
            <Button
              style={{
                justifyContent: "left",
                borderRadius: 0,
                fontSize: "1.1em",
                height: "55px",
                paddingLeft: "20px",
              }}
              onClick={handleOnClick(nameString)} fullWidth>
              {nameString}
            </Button>
          </Box>
        )
      },
    )
  }
}

export default OwnTabs
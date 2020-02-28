import React from "react"
import { Box, Button } from "@material-ui/core"
import { connect } from "react-redux"

import { setSelectedTab } from "../../state/app"

function OwnTabs({ selectedTab, dispatch, tabs, expand }) {
  const handleOnClick = (tab) => event => {
    if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
      return
    }
    dispatch(setSelectedTab(tab))
    expand()
  }

  return (
    <>
      <Box display="flex">
        {createTabHeads(tabs)}
      </Box>
      {tabs[selectedTab]}
    </>
  )

  function createTabHeads(tabs) {
    return Object.keys(tabs).map(name => {
        let nameString = name.toString()
        return (
          <Box key={nameString} style={nameString === selectedTab ? { background: "white" } : { background: "#F088A5" }}
               flex={1}>
            <Button
              style={getStyling(nameString, selectedTab)}
              onClick={handleOnClick(nameString)} fullWidth>
              {nameString}
            </Button>
          </Box>
        )
      },
    )
  }

  function getStyling(nameString, selectedTab) {
    return nameString === selectedTab ?
      {
        color: "black",
        justifyContent: "left",
        borderRadius: 0,
        fontSize: "1.1em",
        height: "55px",
        paddingLeft: "20px",
      }
      :
      {
        color: "white",
        justifyContent: "left",
        borderRadius: 0,
        fontSize: "1.1em",
        height: "55px",
        paddingLeft: "20px",
      }
  }
}

export default connect(state => ({
  selectedTab: state.app.selectedTab,
}), null)(OwnTabs)
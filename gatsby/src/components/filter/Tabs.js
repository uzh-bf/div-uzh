import React from 'react'
import { Box, Button } from '@material-ui/core'

import { setSelectedTab } from '../../state/reducer'

function OwnTabs({ tabs, expand, dispatch, selectedTab }) {
  const handleOnClick = (tab) => (event) => {
    if (
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return
    }
    dispatch(setSelectedTab(tab))
    expand()
  }

  return (
    <>
      <Box display="flex">{createTabHeads(tabs)}</Box>
      {tabs[selectedTab]}
    </>
  )

  function createTabHeads(tabs) {
    return Object.keys(tabs).map((name) => {
      const nameString = name.toString()
      return (
        <Box
          key={nameString}
          style={
            nameString === selectedTab
              ? { background: 'white' }
              : { background: '#F088A5' }
          }
          flex={1}
        >
          <Button
            style={getStyling(nameString, selectedTab)}
            onClick={handleOnClick(nameString)}
            fullWidth
          >
            {nameString}
          </Button>
        </Box>
      )
    })
  }

  function getStyling(nameString, selectedTab) {
    return nameString === selectedTab
      ? {
          color: 'black',
          justifyContent: 'left',
          fontSize: '1.1em',
          height: '55px',
          paddingLeft: '20px',
        }
      : {
          color: 'white',
          justifyContent: 'left',
          fontSize: '1.1em',
          height: '55px',
          paddingLeft: '20px',
        }
  }
}

export default OwnTabs

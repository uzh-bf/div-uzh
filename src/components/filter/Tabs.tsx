import { Box, Button } from '@material-ui/core'
import React from 'react'
import { setSelectedTab } from './reducer'

interface OwnTabsProps {
  tabs: any
  expand: any
  dispatch: any
  selectedTab: string
  language: string
}
function OwnTabs({
  tabs,
  expand,
  dispatch,
  selectedTab,
  language,
}: OwnTabsProps) {
  const handleOnClick = (tab: any) => (event: any) => {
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

  function createTabHeads(tabs: any) {
    return Object.keys(tabs).map((name) => {
      const nameString = name.toString()
      let displayedNameString = ''
      if (language === 'en') {
        if (nameString == 'Medien') {
          displayedNameString = 'Media'
        }
        if (nameString == 'Werkzeuge') {
          displayedNameString = 'Tools'
        }
      } else {
        displayedNameString = nameString
      }

      return (
        <Box
          key={displayedNameString}
          style={
            nameString === selectedTab
              ? { background: 'white' }
              : { background: '#F088A5' }
          }
          flex={1}
        >
          <Button
            style={styling(nameString, selectedTab)}
            onClick={handleOnClick(nameString)}
            fullWidth
          >
            {displayedNameString}
          </Button>
        </Box>
      )
    })
  }

  function styling(nameString: string, selectedTab: string) {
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

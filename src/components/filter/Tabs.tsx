import { Box } from '@material-ui/core'
import React from 'react'
import { FilterAction, setSelectedTab } from './reducer'
import TabHead from './TabHead'

function Tabs({
  tabs,
  expand,
  dispatch,
  selectedTab,
  language,
  children,
}: {
  tabs: Record<string, React.ReactNode>
  expand: () => void
  dispatch: React.Dispatch<FilterAction>
  selectedTab: string
  language: string
  children?: React.ReactNode
}) {
  const handleTabClick =
    (tab: string) => (event: React.MouseEvent | React.KeyboardEvent) => {
      if (
        event.type === 'keydown' &&
        ((event as React.KeyboardEvent).key === 'Tab' ||
          (event as React.KeyboardEvent).key === 'Shift')
      ) {
        return
      }

      dispatch(setSelectedTab(tab))
      expand()
    }

  return (
    <div>
      <Box display="flex">
        {Object.keys(tabs).map((tabName) => (
          <TabHead
            key={tabName}
            name={tabName}
            isSelected={tabName === selectedTab}
            onClick={handleTabClick(tabName)}
            language={language}
          />
        ))}
      </Box>
      {children}
    </div>
  )
}

export default Tabs

import { Box } from '@mui/material'
import React from 'react'
import { FilterAction, setSelectedTab } from './reducer'
import TabHead from './TabHead'

function Tabs({
  tabs,
  expand,
  dispatch,
  selectedTab,
  messages,
  children,
}: {
  tabs: Record<string, React.ReactNode>
  expand: () => void
  dispatch: React.Dispatch<FilterAction>
  selectedTab: string
  messages: Record<string, any>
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
            messages={messages}
          />
        ))}
      </Box>
      {children}
    </div>
  )
}

export default Tabs

import { Box, Button } from '@mui/material'
import React from 'react'
import useTranslations from '../../lib/useTranslations'

function TabHead({
  name,
  isSelected,
  onClick,
  messages,
}: {
  name: string
  isSelected: boolean
  onClick: (event: React.MouseEvent | React.KeyboardEvent) => void
  messages: Record<string, any>
}) {
  const t = useTranslations({ messages })

  return (
    <Box
      key={`header-${name}`}
      style={{
        background: isSelected ? 'white' : '#F088A5',
      }}
      flex={1}
    >
      <Button
        fullWidth
        style={{
          color: isSelected ? 'black' : 'white',
          justifyContent: 'left',
          fontSize: '1.1em',
          height: '55px',
          paddingLeft: '20px',
        }}
        onClick={onClick}
      >
        {name === 'media' ? t('toolbox.media') : t('toolbox.tools')}
      </Button>
    </Box>
  )
}

export default TabHead

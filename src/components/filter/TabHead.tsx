import { Box, Button } from '@material-ui/core'
import React from 'react'

function TabHead({
  name,
  isSelected,
  onClick,
  language,
}: {
  name: string
  isSelected: boolean
  onClick: (event: React.MouseEvent | React.KeyboardEvent) => void
  language: string
}) {
  const nameStringEn = name === 'media' ? 'Media' : 'Tools'
  const nameStringDe = name === 'media' ? 'Medien' : 'Werkzeuge'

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
        {language === 'en' ? nameStringEn : nameStringDe}
      </Button>
    </Box>
  )
}

export default TabHead

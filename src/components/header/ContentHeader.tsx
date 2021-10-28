import { Box, Grid, Typography } from '@material-ui/core'
import React from 'react'
import { pickColor } from '../../lib/colorPicker'

interface HeaderProps {
  title: string
  subtitle: string
  language: string
  showBackButton?: string
}
const Header = ({
  title,
  subtitle,
  language,
  showBackButton = 'false',
}: HeaderProps) => {
  const color = pickColor(title)
  return (
    <Box marginBottom="30px">
      <BackButton showButton={showBackButton} language={language} />
      <Grid container spacing={3} alignItems="flex-end">
        <Grid item xs={false} sm={false} md={3} lg={3}>
          <Box
            style={{
              background: color,
              width: '100%',
              paddingTop: '100%',
              position: 'relative',
            }}
          />
        </Grid>
        <Grid item xs={12} sm={12} md={9} lg={9}>
          <Typography variant="h1">{title}</Typography>
          <Typography variant="subtitle1">{subtitle}</Typography>
        </Grid>
      </Grid>
    </Box>
  )
}

interface BackButtonProps {
  showButton: string
  language: string
}
const BackButton = ({ showButton, language }: BackButtonProps) => {
  if (showButton === 'true') {
    let backText = ''

    if (language === 'en') {
      backText = 'Back'
    } else {
      backText = 'Zurück'
    }

    return (
      <Box display="flex">
        <Box flexGrow={1} />
        <Typography
          variant="subtitle1"
          style={{
            cursor: 'pointer',
            textDecoration: 'none',
            color: '#000000',
          }}
          onClick={() => {
            window.history.back()
          }}
        >
          <b>&lt;</b> {backText}
        </Typography>
      </Box>
    )
  } else {
    return <div style={{ height: 36 }}></div>
  }
}

export default Header

import Grid from '@material-ui/core/Grid'
import React from 'react'
import { ElementContentRow, TextContentRow } from '../content/ContentRow'
import { getBundle } from './collection/iconBundler'
import { IconTile } from './IconDialog'

interface IconsGridProps {
  language: string
}
const IconsGrid = ({ language }: IconsGridProps) => {
  const icons = getBundle()
  return (
    <Grid container>
      {icons.map((icon) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={icon.name}>
          <IconTile icon={icon} language={language} />
        </Grid>
      ))}
    </Grid>
  )
}

interface IconsViewProps {
  language: string
}
const IconsView = ({ language }: IconsViewProps) => {
  let description: any
  let iconGridText = ''

  if (language === 'en') {
    description = (
      <TextContentRow
        key={'Desc'}
        desc={'About the Icons'}
        content={
          <>
            The copyright of the icons is held by the University of Zurich,
            Central Informatics, MELS/SIVIC and must be stated when used outside
            of teaching and research at the University of Zurich.
            <br />
            The icons were developed by Petra Dollinger, MELS/SIVIC for the
            project "Digital visualization for the improvement of university
            teaching"
            <br />
            <br />
            All icons can be downloaded as SVG and PNG images in various colors.
          </>
        }
      />
    )
    iconGridText = 'The Icons'
  } else {
    description = (
      <TextContentRow
        key={'Desc'}
        desc={'Über die Icons'}
        content={
          <>
            Das Copyright der Icons liegt bei der Universität Zürich, Zentrale
            Informatik, MELS/SIVIC und muss bei ei­ner Verwendung ausserhalb der
            Lehre und Forschung an der Universität Zürich angegeben werden.
            <br />
            Die Icons wur­den von Petra Dollinger, MELS/SIVIC für das Projekt
            "Digitale Visualisierung zur Verbesserung der Hochschullehre"
            gestaltet.
            <br />
            <br />
            Alle Icons können im SVG- und PNG-Format in diversen Farben
            heruntergeladen werden.
          </>
        }
      />
    )
    iconGridText = 'Die Icons'
  }

  return (
    <>
      {description}
      <ElementContentRow
        key={'Grid'}
        desc={iconGridText}
        content={<IconsGrid language={language} />}
      />
    </>
  )
}

export default IconsView

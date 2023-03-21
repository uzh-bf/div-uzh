import Grid from '@material-ui/core/Grid'
import Image from 'next/image'
import React from 'react'
import LicenseIMG from '../../../public/by-nc-nd.png'
import { ElementContentRow, TextContentRow } from '../content/ContentRow'
import { getBundle } from './collection/iconBundler'
import IconTile from './IconDialog'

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
      <>
        <TextContentRow
          key="Desc"
          desc="About the Icons"
          content={
            <div className="space-y-4">
              <div>
                The icons were developed by Petra Dollinger, MELS/SIVIC for the
                project "Digital Visualisation for the Improvement of University
                Teaching".
              </div>
              <div>
                All icons can be downloaded as SVG and PNG images in various
                colors.
              </div>
            </div>
          }
        />
        <TextContentRow
          key="License"
          desc="License"
          content={
            <div className="space-y-4">
              <div>
                The icons are licensed under CC BY-NC-ND 4.0. Attribution to the
                creators is required:{' '}
                <span className="font-bold">
                  "Icons by MELS, University of Zurich (www.div.uzh.ch)"
                </span>
                . Usage with a primarily commercial intent as well as the
                creation of derivative works is not permitted.
              </div>
              <div>
                <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">
                  <Image
                    src={LicenseIMG}
                    alt="CC BY-NC-ND 4.0"
                    width={150}
                    height={60}
                    className="object-contain"
                  />
                </a>
              </div>
            </div>
          }
        />
      </>
    )
    iconGridText = 'The Icons'
  } else {
    description = (
      <>
        <TextContentRow
          key="Desc"
          desc="About the Icons"
          content={
            <div className="space-y-4">
              <div>
                Die Icons wur­den von Petra Dollinger, MELS/SIVIC für das
                Projekt "Digitale Visualisierung zur Verbesserung der
                Hochschullehre" gestaltet.
              </div>
              <div>
                Alle Icons können im SVG- und PNG-Format in diversen Farben
                heruntergeladen werden.
              </div>
            </div>
          }
        />
        <TextContentRow
          key="License"
          desc="License"
          content={
            <div className="space-y-4">
              <div>
                Die Icons sind unter CC BY-NC-ND 4.0 lizenziert. Die Nennung der
                Urheberschaft ist erforderlich:{' '}
                <span className="font-bold">
                  "Icons by MELS, University of Zurich (www.div.uzh.ch)"
                </span>
                . Die Nutzung mit vorwiegend kommerzieller Absicht und die
                Erstellung von Derivaten sind nicht erlaubt.
              </div>
              <div>
                <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">
                  <Image
                    src={LicenseIMG}
                    alt="CC BY-NC-ND 4.0"
                    width={150}
                    height={60}
                    className="object-contain"
                  />
                </a>
              </div>
            </div>
          }
        />
      </>
    )
    iconGridText = 'Die Icons'
  }

  return (
    <>
      {description}
      <ElementContentRow
        key="Grid"
        desc={iconGridText}
        content={<IconsGrid language={language} />}
      />
    </>
  )
}

export default IconsView

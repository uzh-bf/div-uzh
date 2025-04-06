import React from 'react'
import ElementContentRow from '../content/ElementContentRow'
import TextContentRow from '../content/TextContentRow'
import IconsGrid from './IconsGrid'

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
          description="About the Icons"
          content={
            <div className="space-y-4">
              <div>
                The icons were developed by Petra Dollinger, MELS/SIVIC for the
                project &quot;Digital Visualisation for the Improvement of
                University Teaching&quot;.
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
          description="License"
          content={
            <div className="space-y-4">
              <div>
                The icons are licensed under CC BY-NC-ND 4.0. Attribution to the
                creators is required:{' '}
                <span className="font-bold">
                  &quot;Icons by MELS, University of Zurich
                  (www.div.uzh.ch)&quot;
                </span>
                . Usage with a primarily commercial intent as well as the
                creation of derivative works is not permitted.
              </div>
              <div>
                <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">
                  <img
                    className="w-48"
                    src="/by-nc-nd.png"
                    alt="CC BY-NC-ND 4.0"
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
          description="About the Icons"
          content={
            <div className="space-y-4">
              <div>
                Die Icons wur­den von Petra Dollinger, MELS/SIVIC für das
                Projekt &quot;Digitale Visualisierung zur Verbesserung der
                Hochschullehre&quot; gestaltet.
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
          description="License"
          content={
            <div className="space-y-4">
              <div>
                Die Icons sind unter CC BY-NC-ND 4.0 lizenziert. Die Nennung der
                Urheberschaft ist erforderlich:{' '}
                <span className="font-bold">
                  &quot;Icons by MELS, University of Zurich
                  (www.div.uzh.ch)&quot;
                </span>
                . Die Nutzung mit vorwiegend kommerzieller Absicht und die
                Erstellung von Derivaten sind nicht erlaubt.
              </div>
              <div>
                <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">
                  <img
                    className="w-48"
                    src="/by-nc-nd.png"
                    alt="CC BY-NC-ND 4.0"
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
        description={iconGridText}
        content={<IconsGrid language={language} />}
      />
    </>
  )
}

export default IconsView

import Head from 'next/head'
import React from 'react'
import ContentBlock from '../components/content/ContentBlock'
import ContentRow from '../components/content/ContentRow'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'

interface VisualizationsProps {
  language: string
}
const Visualizations = ({ language }: VisualizationsProps) => {
  let title = ''
  let subtitle = ''
  let blockContent = []

  if (language === 'en') {
    title = 'Visualizations'
    subtitle = 'Visualizations for simplified knowledge transfer'
    blockContent = [
      {
        title: 'Drawn Icons',
        content:
          'The Teaching Center produced over 100 individualized illustrations on Photoshop for each chapter of the courses offered since October 2020. They are intended to help contextualize the material learned and to start with an initial differentiation of the chapters.',
        imgSrc: '/assets/visualizations_drawnicons_1.jpg',
        buttonText: 'Icons',
        link: './visualizations/drawn-icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Vector-based icons',
        content:
          'A basic set of vector-based icons has been designed for simplified representations in script and eLearning. Together with the toolbox, these should enable lecturers and their collaborators to visualize an existing idea.',
        imgSrc: '/assets/visualizations_vectorbased_icons.png',
        buttonText: 'Icons',
        link: './uzh_icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Animated video with Doodly',
        content:
          'The cutting and animation program Doodly was used to create introductory videos on topics from the Corporate Finance course. Such introductory videos are intended to simplify the introduction to a topic and to facilitate the integration into already acquired knowledge.',
        imgSrc: '/assets/visualizations_doodly_1.png',
        buttonText: 'Demos',
        link: './visualizations/doodly',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Animated video with Animaker',
        content:
          'The animation program Animaker was used to create an animation that shows the students how the free cash flows of a company are calculated. By visualizing the individual components of the free cash flow, the underlying intuition of the calculation is to be shown.',
        imgSrc: '/assets/visualizations_animaker_2.png',
        buttonText: 'Animaker',
        link: './visualizations/animaker',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interactive animation with H5P',
        content:
          'Using an interactive H5P animation, students were asked to calculate the value of a company in two different ways. The animation takes the form of a quiz and shows students the intuition behind the calculation methods.',
        imgSrc: '/assets/visualizations_h5panimations.png',
        buttonText: 'Animation',
        link: './visualizations/h5p-animations',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interactive animation with R-markdown',
        content:
          'For various lectures, an attempt was made to illustrate certain topics using interactive animations. Examples of visualizations are the Mogdiliani Miller Proposition (Corporate Finance) and the Black-Scholes model (Asset Pricing). Similar codes for visualizations can be found in the R Graph Gallery.',
        imgSrc: '/assets/visualizations_r-markdown.png',
        buttonText: 'R-Markdown',
        link: 'https://www.uzh.ch/de.html', // TODO
        imgContain: true,
        newTab: true,
      },
    ]
  } else {
    title = 'Visualisierung'
    subtitle = 'Visualisierungen für eine vereinfachte Wissensvermittlung'
    blockContent = [
      {
        title: 'Gezeichnete Icons',
        content:
          'Das Teaching Center fertigte seit Oktober 2020 über 100 individualisierte Illustrationen auf Photoshop für die einzelnen Kapitel der angebotenen Kurse an. Sie sollen helfen, den erlernten Stoff zu kontextualisieren und bei einer ersten Unterscheidung der Kapitel anzusetzen.',
        imgSrc: '/assets/visualizations_drawnicons_1.jpg',
        buttonText: 'Icons',
        link: './visualizations/drawn-icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Vektorbasierte Icons',
        content:
          'Für vereinfachte Darstellungen in Skript und eLearning wurde ein Grundbestand an vektorbasierten Icons entworfen. Zusammen mit dem Werkzeugkasten, sollen diese den Dozierenden und deren Mitarbeitenden ermöglichen, eine bestehende Idee zu visualisieren.',
        imgSrc: '/assets/visualizations_vectorbased_icons.png',
        buttonText: 'Icons',
        link: './uzh_icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Animiertes Video mit Doodly',
        content:
          'Auf dem Schneide- und Animationsprogramm Doodly wurden Einführungsvideos zu Themem aus dem Kurs Corporate Finance gestaltet. Durch solche Einführungsvideos soll der Einstieg in ein Thema vereinfacht und die Einordnung in bereits erlerntes Wissen erleichtert werden.',
        imgSrc: '/assets/visualizations_doodly_1.png',
        buttonText: 'Demos',
        link: './visualizations/doodly',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Animiertes Video mit Animaker',
        content:
          'Mit dem Animationsprogramm Animaker wurde eine Animation gestaltet, welche den Studierenden zeigt, wie die Free Cash-Flows eines Unternehmens berechnet werden. Durch die Visualisierung der einzelnen Bestandteile des Free Cash-Flows, soll die zugrundeliegende Intuition der Berechnung aufgezeigt werden.',
        imgSrc: '/assets/visualizations_animaker_2.png',
        buttonText: 'Animaker',
        link: './visualizations/animaker',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interaktive Animation mit H5P',
        content:
          'Anhand einer interaktiven H5P Animation wurden die Studierenden aufgefordert den Wert eines Unternehmens auf zwei verschiedene Arten zu berechnen. Die Animation nimmt die Form eines Quizes an und zeigt den Studierenden die Intuition hinter den Berechnungsmethoden auf.',
        imgSrc: '/assets/visualizations_h5panimations.png',
        buttonText: 'Animation',
        link: './visualizations/h5p-animations',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interaktive Animation mit R-Markdown',
        content:
          'Für verschiedene Vorlesungen wurde versucht, gewisse Thematiken anhand von interaktiven Animationen zu veranschaulichen. Beispiele für Veranschaulichungen sind die Mogdiliani Miller Proposition (Corporate Finance) und das Black-Scholes-Modell (Asset Pricing). Ähnliche Codes für Visualisierungen können in der R Graph Gallery gefunden werden.',
        imgSrc: '/assets/visualizations_r-markdown.png',
        buttonText: 'R-Markdown',
        link: 'https://www.uzh.ch/de.html', // TODO
        imgContain: true,
        newTab: true,
      },
    ]
  }

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={subtitle} />
      </Head>
      <DefaultLayout
        background="#fff"
        tag={title}
        tagEN={title}
        language={language}
      >
        <Header
          title={title}
          subtitle={subtitle}
          showBackButton="false"
          language={language}
        />
        <div className="-mt-8">
          {blockContent.map((block) => (
            <ContentRow
              key={block.title}
              desc={''}
              content={
                <ContentBlock
                  title={block.title}
                  content={block.content}
                  imgSrc={block.imgSrc}
                  buttonText={block.buttonText}
                  link={block.link}
                  imgContain={block.imgContain}
                  newTab={block.newTab}
                />
              }
            />
          ))}
        </div>
      </DefaultLayout>
    </>
  )
}

export default Visualizations
export const getStaticProps = () => {
  return { props: { language: 'de' } }
}

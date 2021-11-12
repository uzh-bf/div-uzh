import Head from 'next/head'
import React from 'react'
import ContentBlock from '../components/content/ContentBlock'
import ContentRow from '../components/content/ContentRow'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'

interface IllustrationsProps {
  language: string
}
const Illustrations = ({ language }: IllustrationsProps) => {
  let title = ''
  let subtitle = ''
  let blockContent = []

  if (language === 'en') {
    title = 'Illustrations'
    subtitle = 'Description Text'
    blockContent = [
      {
        title: 'Drawn Icons',
        content:
          'The Teaching Center produced over 100 individualized illustrations on Photoshop for each chapter of the courses offered since October 2020. They are intended to help contextualize the material learned and to start with an initial differentiation of the chapters.',
        imgSrc: '/assets/illustrations_drawnicons_1.jpg',
        buttonText: 'Icons',
        link: './illustrations/drawn-icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interactive animation with R-markdown',
        content:
          'TODO: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'TODO',
        link: './illustrations/r-markdown', // TODO
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Vector-based icons',
        content:
          'A basic set of vector-based icons has been designed for simplified representations in script and eLearning. Together with the toolbox, these should enable lecturers and their collaborators to visualize an existing idea.',
        imgSrc: '/assets/illustrations_vectorbased_icons.png',
        buttonText: 'Icons',
        link: './uzh_icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interactive animation with H5P',
        content:
          'TODO: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'TODO',
        link: 'https://www.uzh.ch/de.html', // TODO
        imgContain: true,
        newTab: true,
      },
      {
        title: 'Animated video with Doodly',
        content:
          'TODO: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'TODO',
        link: 'https://www.uzh.ch/de.html', // TODO
        imgContain: true,
        newTab: true,
      },
      {
        title: 'Animated video with Animaker',
        content:
          'TODO: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'TODO',
        link: 'https://www.uzh.ch/de.html', // TODO
        imgContain: true,
        newTab: true,
      },
    ]
  } else {
    title = 'Illustrationen'
    subtitle = 'Beschreibung Text'
    blockContent = [
      {
        title: 'Gezeichnete Icons',
        content:
          'Das Teaching Center fertigte seit Oktober 2020 über 100 individualisierte Illustrationen auf Photoshop für die einzelnen Kapitel der angebotenen Kurse an. Sie sollen helfen, den erlernten Stoff zu kontextualisieren und bei einer ersten Unterscheidung der Kapitel anzusetzen.',
        imgSrc: '/assets/illustrations_drawnicons_1.jpg',
        buttonText: 'Icons',
        link: './illustrations/drawn-icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interaktive Animation mit R-Markdown',
        content:
          'TODO: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'TODO',
        link: './illustrations/r-markdown', // TODO
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Vektorbasierte Icons',
        content:
          'Für vereinfachte Darstellungen in Skript und eLearning wurde ein Grundbestand an vektorbasierten Icons entworfen. Zusammen mit dem Werkzeugkasten, sollen diese den Dozierenden und deren Mitarbeitenden ermöglichen, eine bestehende Idee zu visualisieren.',
        imgSrc: '/assets/illustrations_vectorbased_icons.png',
        buttonText: 'Icons',
        link: './uzh_icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interaktive Animation mit H5P',
        content:
          'TODO: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'TODO',
        link: 'https://www.uzh.ch/de.html', // TODO
        imgContain: true,
        newTab: true,
      },
      {
        title: 'Animiertes Video mit Doodly',
        content:
          'TODO: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'TODO',
        link: 'https://www.uzh.ch/de.html', // TODO
        imgContain: true,
        newTab: true,
      },
      {
        title: 'Animiertes Video mit Animaker',
        content:
          'TODO: Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'TODO',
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

export default Illustrations
export const getStaticProps = () => {
  return { props: { language: 'de' } }
}

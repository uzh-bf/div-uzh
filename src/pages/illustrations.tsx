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
        title: 'Illustrations Photoshop',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Page',
        link: './illustrations/photoshop',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interactive animation with R-markdown',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Page',
        link: './illustrations/r-markdown',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Vector based icons',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Icons',
        link: './uzh_icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interactive animation with H5P',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Link',
        link: 'https://www.uzh.ch/de.html',
        imgContain: true,
        newTab: true,
      },
      {
        title: 'Animated video with Doodly',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Link',
        link: 'https://www.uzh.ch/de.html',
        imgContain: true,
        newTab: true,
      },
      {
        title: 'Animated video with Animaker',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Link',
        link: 'https://www.uzh.ch/de.html',
        imgContain: true,
        newTab: true,
      },
    ]
  } else {
    title = 'Illustrationen'
    subtitle = 'Beschreibung Text'
    blockContent = [
      {
        title: 'Illustrationen Photoshop',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Page',
        link: './illustrations/photoshop',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interaktive Animation mit R-Markdown',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Page',
        link: './illustrations/r-markdown',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Vektorbasierte Icons',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Icons',
        link: './uzh_icons',
        imgContain: true,
        newTab: false,
      },
      {
        title: 'Interaktive Animation mit H5P',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Link',
        link: 'https://www.uzh.ch/de.html',
        imgContain: true,
        newTab: true,
      },
      {
        title: 'Animiertes Video mit Doodly',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Link',
        link: 'https://www.uzh.ch/de.html',
        imgContain: true,
        newTab: true,
      },
      {
        title: 'Animiertes Video mit Animaker',
        content:
          'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.',
        imgSrc: '/assets/3_animationserstellung.jpg',
        buttonText: 'Link',
        link: 'https://www.uzh.ch/de.html',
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

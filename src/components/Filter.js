import React from "react"
import { graphql, useStaticQuery } from "gatsby"
import { useTranslation } from "react-i18next"
import styled from "styled-components"

import Column from "./util/FilterColumn"
import Tabs from "./util/Tabs"

const Title = styled.p`
  font-family: 'IBM Plex Sans';
  font-size: 1em;
  text-align: left;
  color: white;
  margin-bottom: 0.25em;
`

const Content = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  grid-gap: 1rem;
  padding: 1em;
  background-color: white;
`

// TODO Translation doesn't work on Tab Headers!
function Filter () {
  const { t } = useTranslation()
  const data = useStaticQuery(graphql`
    query FilterQuery{
      allFilterJson {
        edges {
          node {
            title
            items
          }
        }
      }
    }
  `).allFilterJson
  return (
    <div>
      <Title>
        {t("choose")}
      </Title>
      <Tabs activeTab={{id: "tab1"}}>
        <Tabs.Tab id="tab1" title={t("media")}>
          <Content>{ getFilterColumns(data) }</Content>
        </Tabs.Tab>
        <Tabs.Tab id="tab2" title={t("tools")}>
          <Content>WORK IN PROGRESS</Content>
        </Tabs.Tab>
      </Tabs>
    </div>
  )
}

function getFilterColumns(data) {
  const columns = [];
  console.log(JSON.stringify(data));
  
  data.edges.forEach(({node}) => 
    columns.push(<Column key={ node.title } title={ node.title } items={ node.items }/>)
  );

  return columns; 
}

export default Filter;
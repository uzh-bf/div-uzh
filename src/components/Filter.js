import React, { useState } from "react"
import { graphql, useStaticQuery } from "gatsby"
import { useTranslation } from "react-i18next"
import styled from "styled-components"

import Column from "./util/FilterColumn"
import Tabs from "./util/Tabs"
import Grid from "./Grid"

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
  const [filters, setFilters] = useState([]);
  const { t } = useTranslation(); // TODO move static query to hooks folder and make own function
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
          <Content>{ getFilterColumns(data, text => { //TODO make in to own functions
              let filtersCopy = [...filters];
              filtersCopy.push(text)
              setFilters(filtersCopy)
            },
          text => {
            setFilters(filters.filter(fil => fil !== text))
            })
          }</Content>
          <br/>
          <Grid filter= { filters }/>
        </Tabs.Tab>
        <Tabs.Tab id="tab2" title={t("tools")}>
          <Content>WORK IN PROGRESS</Content>
        </Tabs.Tab>
      </Tabs>
    </div>
  )
}

function getFilterColumns(data, add, remove) {
  const columns = [];
  
  data.edges.forEach(({node}) => 
    columns.push(<Column key={ node.title } title={ node.title } items={ node.items } add={ add } remove={ remove }/>)
  );

  return columns; 
}

export default Filter;
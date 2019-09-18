import React, { useState } from "react"
import { useTranslation } from "react-i18next"
import styled from "styled-components"
import { useFilterQuery } from "../../hooks/FilterHook"

import Column from "./FilterColumn"
import Tabs from "./tabs/Tabs"
import Grid from "../grid/Grid"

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
  const { t } = useTranslation();
  const data = useFilterQuery();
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
import React from "react"
import styled from "styled-components"

//internationalization
import "../i18n"

//components
import PageHeader from "../components/header/PageHeader"
import Filter from "../components/filter/Filter"

const Wrapper = styled.div`
  padding: 3em;
`;

function Index() {
  return (
    <Wrapper>
      <PageHeader tag="toolbox" title="title" text="subtitle"/> 
      <Filter/> 
    </Wrapper>
  )
}

export default Index
import React from "react"
import styled from "styled-components"

//internationalization
import "../i18n"

//components
import PageHeader from "../components/PageHeader"
import Filter from "../components/Filter"
import Grid from "../components/Grid"

const Wrapper = styled.div `
  padding: 3em;
`;

function Index() {
  return (
    <Wrapper>
      <PageHeader/> 
      <Filter/> 
      <br/>
      <Grid/>
    </Wrapper>
  )
}

export default Index
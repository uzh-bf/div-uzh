import React from "react"
import styled from "styled-components"

//internationalization
import "../i18n"

//components
import PageHeader from "../components/PageHeader"
import Filter from "../components/Filter"

const Wrapper = styled.div `
  padding: 3em;
`;

function Index() {
  return (
    <Wrapper>
      <PageHeader/> 
      <Filter/> 
    </Wrapper>
  )
}

export default Index
import React from "react"
import styled, { css } from "styled-components"

//internationalization
import "../i18n"

//components
import PageHeader from "../components/PageHeader"
import Filter from "../components/Filter"

const Wrapper = styled.div `
    padding: 3em;
`;

export default index => (
    <Wrapper>
        <PageHeader/>   
        <Filter/> 
    </Wrapper>
)

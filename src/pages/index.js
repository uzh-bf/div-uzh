import React, { Component } from "react"
import { graphql } from 'gatsby'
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

class Index extends Component {
  render() {
    return (
      <Wrapper>
        <PageHeader/> 
        <Filter data={ this.props.data.allFilterJson }/> 
        <br/>
        <Grid data={ this.props.data.allToolsJson }/>
      </Wrapper>
    )
  }
}

export default Index

//TODO move the querys to their components with StaticQuery
export const GridQuery = graphql`
  query {
    allFilterJson {
      edges {
        node {
          title
          items
        }
      }
    }

    allToolsJson {
      edges {
        node {
          name
          visualization
          output
          interaktiv
          pricing
          link
        }
      }
    }
  }  
`   
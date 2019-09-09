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
                <Filter data={this.props.data.allFiltersCsv}/> 
                <br/>
                <Grid data={this.props.data.allToolsCsv}/>
            </Wrapper>
        )
    }
}

export default Index

export const GridQuery = graphql`
  query {
    allToolsCsv {
        edges {
            node {
                key
                title
                link
        }
      }
    }
    allFiltersCsv {
        edges {
            node {
                title
                filter1
                filter2
                filter3
            }
        }
    } 
  }
`
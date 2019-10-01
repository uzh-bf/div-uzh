import React from "react"
import styled from "styled-components"
import { graphql } from "gatsby";

//components
import Layout from "../../components/layout"
import PageHeader from "../../components/header/PageHeader"
import pic from "../../images/dummy.png"

const DescriptionLong = styled.div`
`;

const DetailSider = styled.div`
  padding: 1em
  border-left: 1px solid black;
`;

const Wrapper = styled.div`
  display: grid;
  justify-items: center;
  grid-template-columns: minmax(200px, 2fr) minmax(200px, 1fr);
  grid-gap: 1rem;
  padding: 1em;
`;

function Tools ({ data }) {
  var tool = data.allSitePage.edges[0].node.context;
  return (
    <Layout>
      <PageHeader tag="Tool" title={ tool.name } text="….………………….Kurzbeschrieb….…………………."/>
      <img src={ pic } alt="Tool Screenshot" width="100%"/>
      <Wrapper>
        <DescriptionLong>
          <p>Beschreibung lang
            …….………………………………….......
            …………………………………..............
            …….………………………………….......
            …………………………………..............
            …….………………………………….......
            …………………………………..............
            …….………………………………….......
            …………………………………..............
            …….………………………………….......
            …………………………………..............
            …….………………………………….......
            …………………………………..............
            …….………………………………….......
            …………………………………..............
          </p>
        </DescriptionLong>
        <DetailSider>
          <p>Komplexität: 3/5</p>
          <p>Kosten: 100.-</p>
          <p>Hochschullizenz: Ja/Nein</p>
          <p>Softwaretyp: online/lokal</p>
          <p>Plattform: Mac/Windows</p>
          <p>Interaktiver Output: Ja/Nein</p>
          <p>Datenstandort: CH/US/EU</p>
          <p>Lizenz: gratis/mit Erwähnung</p>
          <a href={ tool.link }><b>Link zum Tool</b></a>
        </DetailSider>
      </Wrapper>
    </Layout>
  )
}

export default Tools

export const query = graphql`
  query($path: String!) {
    allSitePage(filter: { path: { eq: $path }}) {
      edges {
        node {
          context {
            name
            link
          }
        }
      }
    }
  }
`
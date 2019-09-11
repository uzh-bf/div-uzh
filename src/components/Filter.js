import React, { Component } from "react"
import { withTranslation } from "react-i18next"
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

class Filter extends Component {
    render() {
      const { t } = this.props;
      const data = this.props.data
      return (
          <div>
            <Title>
              {t("choose")}
            </Title>
            <Tabs activeTab={{id: "tab1"}}>
              <Tabs.Tab id="tab1" title={t("media")}>
                <Content>
                  {getFilterColumns(data)}
                </Content>
              </Tabs.Tab>
              <Tabs.Tab id="tab2" title={t("tools")}>
                <Content>WORK IN PROGRESS</Content>
              </Tabs.Tab>
            </Tabs>
          </div>
      )
    }
}

function getFilterColumns(data) {
  const columns = [];
  data.edges.forEach(filter => 
    columns.push(<Column key={ filter.node.title } title={ filter.node.title } items={ filter.node.items }/>));

  return columns; 
}

export default withTranslation()(Filter)
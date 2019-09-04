import React, { Component } from "react"
import { withTranslation } from "react-i18next"
import styled, { css } from "styled-components"

import Header from "./FilterHeader"

const Content = styled.div`
    padding: 1em;
    background: white;
`;

const FilterTitle = styled.h2`
    margin: 0;
    font-size: 1em;
    color: black;
`;

class Filter extends Component {
    render() {
        const { t } = this.props
        return (
          <div>
              <Header/>
              <Content>
                  <FilterTitle>TEST</FilterTitle>
                  <FilterTitle>TEST</FilterTitle>
                  <FilterTitle>TEST</FilterTitle>
                  <FilterTitle>TEST</FilterTitle>
                  <FilterTitle>TEST</FilterTitle>
              </Content>
          </div>
        )
    }
}
export default withTranslation()(Filter)

/*
<div>
<Title>
  {t("choose")}
</Title>
<Tabs>
  <div label={t("media")}>
    See ya later, Alligator!
  </div>
  <div label={t("tools")}>
    After &apos;while, Crocodile!
  </div>
</Tabs>
</div>
*/
import React, { Component } from "react"
import { withTranslation } from "react-i18next"
import styled from "styled-components"

import Header from "./FilterHeader"
import Column from "./FilterColumn"

const Content = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  grid-gap: 1rem;
  padding: 1em;
  background-color: white;
`;

class Filter extends Component {
    render() {
        const filters = this.props.data.edges
        return (
            <div>
                <Header/>
                <Content>
                    {filters.map((element, i) => ( // TODO filter elements
                        <Column key={ i } data={ element } />
                    ))}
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
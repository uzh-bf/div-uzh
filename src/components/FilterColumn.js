import React, { Component } from "react"
import { withTranslation } from "react-i18next"
import styled from "styled-components"

const Content = styled.div`
    margin: 1em;
    background-color: red;
`;

class Column extends Component {
    render() {
        const { t } = this.props
        const data = this.props.data.node
        return (
          <Content>
            <h2>{t(data.title)}</h2>
            <p>{t(data.filter1)}</p>
            <p>{t(data.filter2)}</p>
            <p>{t(data.filter3)}</p>
          </Content>
        )
    }
}
export default withTranslation()(Column)
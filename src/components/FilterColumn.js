import React, { Component } from "react"
import { withTranslation } from "react-i18next"
import styled from "styled-components"
import LabledCheckbox from "./Checkbox";

const Content = styled.table`
    margin: 1em;
`;

class Column extends Component {
    render() {
        const { t } = this.props
        const data = this.props.data.node
        return (
            <Content>
                <tr>{t(data.title)}</tr>
                <tr><LabledCheckbox label={ t(data.filter1) }/></tr>
                <tr><LabledCheckbox label={ t(data.filter2) }/></tr>
                <tr><LabledCheckbox label={ t(data.filter3) }/></tr>
          </Content>
        )
    }
}
export default withTranslation()(Column)
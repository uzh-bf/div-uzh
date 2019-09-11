import React, { Component } from "react"
import { withTranslation } from "react-i18next"
import styled from "styled-components"
import LabledCheckbox from "./Checkbox";

const Content = styled.table`
`

const Header = styled.th`
  padding-bottom:0.25em;
  text-align: left;
`

class Column extends Component {
  render() {
    const { t } = this.props
    const title = this.props.title
    const items = this.props.items
    return (
        <Content>
          <tbody>
            <tr>
              <Header>
                { t(title)  }
              </Header>
            </tr>
            {getCheckboxes(t, items)}
          </tbody>
        </Content>
    )
  }
}

function getCheckboxes(t, items) {
  const columns = [];
  items.forEach(name => columns.push(
  <tr>
    <td>
      <LabledCheckbox label={ t(name) }/>
    </td>
  </tr>));
  return columns;
}

export default withTranslation()(Column)
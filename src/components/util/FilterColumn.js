import React from "react"
import { useTranslation } from "react-i18next"
import styled from "styled-components"
import LabledCheckbox from "./Checkbox";

const Content = styled.table`
`

const Header = styled.th`
  padding-bottom:0.25em;
  text-align: left;
`

function Column (props) {
  const { t } = useTranslation()
  const title = props.title
  const items = props.items
  return (
      <Content>
        <tbody>
          <tr>
            <Header>
              { t(title)  }
            </Header>
          </tr>
          { getCheckboxes(t, items) }
        </tbody>
      </Content>
  )
}

function getCheckboxes(t, items) {
  const columns = []
  items.forEach(name => columns.push(
  <tr key={ name }>
    <td>
      <LabledCheckbox key={ name } label={ t(name) }/>
    </td>
  </tr>))
  return columns
}

export default Column
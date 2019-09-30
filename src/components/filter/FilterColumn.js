import React from "react"
import { useTranslation } from "react-i18next"
import styled from "styled-components"
import Checkbox from '@material-ui/core/Checkbox';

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
          { getCheckboxes(t, items, props.add, props.remove) }
        </tbody>
      </Content>
  )
}

const handleChange = (name, add, remove) => event => {
  if (event.target.checked) {
    add(name);
  } else {
    remove(name);
  }
};

function getCheckboxes(t, items, add, remove) {
  const columns = []
  items.forEach(name => columns.push(
  <tr key={ name }>
    <td>
      <label><Checkbox onChange={ handleChange(name, add, remove)}/>{ t(name) }</label>
    </td>
  </tr>))
  return columns
}

export default Column
import React from "react"
import { useTranslation } from "react-i18next"

import Checkbox from '@material-ui/core/Checkbox';
import Typography from '@material-ui/core/Typography';

function Column (props) {
  const { t } = useTranslation()
  const title = props.title
  const items = props.items
  return (
      <table>
        <tbody>
          <tr>
            <Typography variant="h5">{ t(title) }</Typography>
          </tr>
          { getCheckboxes(t, items, props.add, props.remove) }
        </tbody>
      </table>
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
      <Typography variant="caption"><Checkbox onChange={ handleChange(name, add, remove)}/>{ t(name) }</Typography>
    </td>
  </tr>))
  return columns
}

export default Column
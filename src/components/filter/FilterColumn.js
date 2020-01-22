import React from "react"
import Checkbox from "@material-ui/core/Checkbox"
import Typography from "@material-ui/core/Typography"

function Column(props) {
  let title = props.title
  let items = props.items
  return (
    <table>
      <tbody>
      <tr>
        <Typography variant="h5">{title}</Typography>
      </tr>
      {getCheckboxes(items, props.selected, props.add, props.remove)}
      </tbody>
    </table>
  )
}

function getCheckboxes(items, selected, add, remove) {
  let columns = []
  items.forEach(name => {
      columns.push(
        <tr key={name}>
          <td>
            <Typography variant="caption"><Checkbox checked={selected ? selected.some(i => i === name) : false}
                                                    onChange={(e) => e.target.checked ? add(name) : remove(name)}/>{name}
            </Typography>
          </td>
        </tr>)
    },
  )
  return columns
}

export default Column
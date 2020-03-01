import React from "react"
import FormControlLabel from "@material-ui/core/FormControlLabel"
import Checkbox from "@material-ui/core/Checkbox"
import FormGroup from "@material-ui/core/FormGroup"
import FormLabel from "@material-ui/core/FormLabel"
import FormControl from "@material-ui/core/FormControl"

function Column(props) {
  let title = props.title
  let items = props.items
  return (
    <FormControl style={{ paddingLeft: "0.5em" }}>
      <FormLabel style={{ color: "black" }}>{title}</FormLabel>
      <FormGroup>
        {getCheckboxes(items, props.selected, props.add, props.remove)}
      </FormGroup>
    </FormControl>
  )
}

function getCheckboxes(items, selected, add, remove) {
  let columns = []
  items.forEach(name => {
      columns.push(
        <FormControlLabel
          control={
            <Checkbox checked={selected ? selected.some(i => i === name) : false}
                      onChange={(e) => e.target.checked ? add(name) : remove(name)}/>
          }
          label={name}
        />,
      )
    },
  )
  return columns
}

export default Column
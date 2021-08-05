import React from 'react'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import Checkbox from '@material-ui/core/Checkbox'
import FormGroup from '@material-ui/core/FormGroup'
import FormLabel from '@material-ui/core/FormLabel'
import FormControl from '@material-ui/core/FormControl'

function Column(props) {
  let category = props.category
  return (
    <FormControl style={{ paddingLeft: '0.5em' }}>
      <FormLabel style={{ color: 'black' }}>{category.title}</FormLabel>
      <FormGroup>
        {getCheckboxes(category, props.selected, props.add, props.remove)}
      </FormGroup>
    </FormControl>
  )
}

function getCheckboxes(category, selected, add, remove) {
  let columns = []
  category.items.forEach((name) => {
    columns.push(
      <FormControlLabel
        control={
          <Checkbox
            checked={
              selected ? selected.some((sel) => sel.name === name) : false
            }
            onChange={(e) =>
              e.target.checked
                ? add({
                    name: name,
                    ref: category.ref,
                    orConnection: category.orConnection,
                  })
                : remove(name)
            }
          />
        }
        label={name}
      />
    )
  })
  return columns
}

export default Column

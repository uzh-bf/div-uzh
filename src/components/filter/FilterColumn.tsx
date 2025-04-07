import Checkbox from '@material-ui/core/Checkbox'
import FormControl from '@material-ui/core/FormControl'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import FormGroup from '@material-ui/core/FormGroup'
import FormLabel from '@material-ui/core/FormLabel'
import { ThemeProvider } from '@material-ui/core/styles'
import { push } from '@socialgouv/matomo-next'
import React from 'react'
import useTheme from '../../lib/useTheme'

interface ColumnProps {
  category: any
  filters: any
  add: any
  remove: any
  selected: any
}
const Column = ({ category, filters, add, remove, selected }: ColumnProps) => {
  const theme = useTheme()

  return (
    <ThemeProvider theme={theme}>
      <FormControl style={{ paddingLeft: '0.5em' }}>
        <FormLabel style={{ color: 'black' }}>
          {category.display_name}
        </FormLabel>
        <FormGroup>
          {Checkboxes({ category, filters, selected, add, remove })}
        </FormGroup>
      </FormControl>
    </ThemeProvider>
  )
}

interface CheckboxesProps {
  category: any
  filters: any
  selected: any
  add: any
  remove: any
}
function Checkboxes({
  category,
  filters,
  selected,
  add,
  remove,
}: CheckboxesProps) {
  let columns: any[]
  columns = []
  filters
    .filter((item: any) => item.filterCategory === category.name)
    .forEach((item: any) => {
      columns.push(
        <FormControlLabel
          control={
            <Checkbox
              checked={
                selected
                  ? selected.some((sel: any) => sel.name === item.name)
                  : false
              }
              onChange={(e) => {
                e.target.checked
                  ? add({
                      name: item.name,
                      orConnection: category.orConnection,
                      filterCategory: item.filterCategory,
                    })
                  : remove(item.name)
                push([
                  'trackEvent',
                  'Filter Media/Tools',
                  'Filter ' + item.name + ' changed to ' + e.target.checked,
                ])
              }}
            />
          }
          label={item.display_name}
          key={item.name}
        />
      )
    })

  return columns
}

export default Column

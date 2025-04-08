import FormControl from '@material-ui/core/FormControl'
import FormGroup from '@material-ui/core/FormGroup'
import FormLabel from '@material-ui/core/FormLabel'
import { ThemeProvider } from '@material-ui/core/styles'
import React from 'react'
import {
  MediaFilter,
  MediaFilterCategory,
  ToolFilter,
  ToolFilterCategory,
} from '../../lib/types'
import useTheme from '../../lib/useTheme'
import FilterCheckbox from './FilterCheckbox'
import { SingleFilter } from './reducer'

function FilterColumn({
  category,
  filters,
  add,
  remove,
  selected,
}: {
  category: MediaFilterCategory | ToolFilterCategory
  filters: (MediaFilter | ToolFilter)[]
  add: (identifier: SingleFilter) => void
  remove: (name: string) => void
  selected: SingleFilter[]
}) {
  const theme = useTheme()

  return (
    <ThemeProvider theme={theme}>
      <FormControl style={{ paddingLeft: '0.5em' }}>
        <FormLabel style={{ color: 'black' }}>
          {category.display_name}
        </FormLabel>
        <FormGroup>
          {filters
            .filter((filter) => filter.filterCategory === category.name)
            .map((filter) => (
              <FilterCheckbox
                key={filter.name}
                filter={filter}
                category={category}
                selected={
                  selected
                    ? selected.some(
                        (selectedItem) => selectedItem.name === filter.name
                      )
                    : false
                }
                add={add}
                remove={remove}
              />
            ))}
        </FormGroup>
      </FormControl>
    </ThemeProvider>
  )
}

export default FilterColumn

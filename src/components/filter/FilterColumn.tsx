import { FormControl, FormGroup, FormLabel } from '@mui/material'
import {
  MediaFilter,
  MediaFilterCategory,
  ToolFilter,
  ToolFilterCategory,
} from '../../lib/types'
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
  return (
    <FormControl className="pl-2">
      <FormLabel className="text-black" focused={false}>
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
  )
}

export default FilterColumn

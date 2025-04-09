import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import { push } from '@socialgouv/matomo-next'
import {
  MediaFilter,
  MediaFilterCategory,
  ToolFilter,
  ToolFilterCategory,
} from '../../lib/types'
import { SingleFilter } from './reducer'

function FilterCheckbox({
  filter,
  category,
  selected,
  add,
  remove,
}: {
  filter: MediaFilter | ToolFilter
  category: MediaFilterCategory | ToolFilterCategory
  selected: boolean
  add: (identifier: SingleFilter) => void
  remove: (name: string) => void
}) {
  return (
    <FormControlLabel
      label={filter.display_name}
      control={
        <Checkbox
          checked={selected}
          sx={{
            '&.Mui-checked': {
              color: 'secondary.main',
            },
          }}
          onChange={(e) => {
            if (e.target.checked) {
              add({
                name: filter.name,
                orConnection: category.orConnection,
                filterCategory: filter.filterCategory,
              })
            } else {
              remove(filter.name)
            }

            push([
              'trackEvent',
              'Filter Media/Tools',
              `Filter ${filter.name} changed to ${e.target.checked}`,
            ])
          }}
        />
      }
    />
  )
}

export default FilterCheckbox

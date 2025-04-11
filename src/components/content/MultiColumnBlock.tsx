import { Grid2, Typography } from '@mui/material'
import { MultiColumnBlockSimpleSite } from '../../lib/types'
import ColumnBlock from './ColumnBlock'
import ContentRow from './ContentRow'

function MultiColumnBlock({
  color,
  multiColumnBlock,
}: {
  color: string
  multiColumnBlock: MultiColumnBlockSimpleSite
}) {
  return (
    <ContentRow
      description={
        <Typography variant="body1">
          <b>{multiColumnBlock.title}</b>
        </Typography>
      }
      content={
        <Grid2 container spacing={3}>
          <Grid2
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 4,
            }}
          >
            <ColumnBlock
              content={multiColumnBlock.elements_content[0]}
              color={color}
            />
          </Grid2>
          <Grid2
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 4,
            }}
          >
            <ColumnBlock
              content={multiColumnBlock.elements_content[1]}
              color={color}
            />
          </Grid2>
          <Grid2
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 4,
            }}
          >
            <ColumnBlock
              content={multiColumnBlock.elements_content[2]}
              color={color}
            />
          </Grid2>
        </Grid2>
      }
    />
  )
}

export default MultiColumnBlock

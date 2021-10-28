import { Box, Typography } from '@material-ui/core'

interface ItemProps {
  name: string
  value: string
}
const DetailItem = ({ name, value }: ItemProps) => {
  return (
    <Box>
      <Typography variant="body1">
        <b>{name}</b>
      </Typography>
      <Typography variant="body1">{value}</Typography>
      <br />
    </Box>
  )
}

export default DetailItem

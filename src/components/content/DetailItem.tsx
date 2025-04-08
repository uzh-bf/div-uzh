import { Box, Typography } from '@material-ui/core'

function DetailItem({ name, value }: { name: string; value: string }) {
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

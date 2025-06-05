import ExpandLessOutlinedIcon from '@mui/icons-material/ExpandLessOutlined'
import { Button } from '@mui/material'

function ScrollToTopComponent() {
  const scrollToTop = () => () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <Button
      onClick={scrollToTop()}
      disableElevation
      variant="contained"
      color="secondary"
      className="h-[60px] w-[60px]"
    >
      <ExpandLessOutlinedIcon />
    </Button>
  )
}

export default ScrollToTopComponent

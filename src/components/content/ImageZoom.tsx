import CloseIcon from '@mui/icons-material/Close'
import { Box, IconButton, Modal, Zoom } from '@mui/material'

function ImageZoom({
  open,
  onClose,
  screenshot,
}: {
  open: boolean
  onClose: () => void
  screenshot: string
}) {
  return (
    <Modal
      open={open}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Zoom in={open}>
        <Box width="80%" maxWidth="1600px">
          <IconButton
            style={{ position: 'absolute', right: '5px', top: '5px' }}
            onClick={onClose}
            size="large"
          >
            <CloseIcon />
          </IconButton>
          <Box onClick={onClose}>
            <img
              src={screenshot}
              style={{ cursor: 'zoom-out' }}
              alt="screenshot"
            />
          </Box>
        </Box>
      </Zoom>
    </Modal>
  )
}

export default ImageZoom

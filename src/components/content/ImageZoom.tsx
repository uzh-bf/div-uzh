import CloseIcon from '@mui/icons-material/Close'
import { Box, IconButton, Modal, Zoom } from '@mui/material'

function ImageZoom({
  open,
  onClose,
  screenshot,
  alt,
  width = '80%',
}: {
  open: boolean
  onClose: () => void
  screenshot: string
  alt?: string
  width?: string
}) {
  return (
    <Modal
      disableAutoFocus
      open={open}
      className="flex items-center justify-center"
    >
      <>
        <IconButton
          className="fixed right-2 top-2 z-10"
          onClick={onClose}
          size="large"
        >
          <CloseIcon />
        </IconButton>

        <Zoom in={open}>
          <Box
            width={width}
            maxWidth="1600px"
            maxHeight="90vh"
            sx={{ position: 'relative' }}
          >
            <Box
              onClick={onClose}
              sx={{ display: 'flex', justifyContent: 'center' }}
            >
              <img
                src={screenshot}
                className="h-auto max-h-[85vh] w-auto max-w-full cursor-zoom-out object-contain"
                alt={alt ?? 'screenshot'}
              />
            </Box>
          </Box>
        </Zoom>
      </>
    </Modal>
  )
}

export default ImageZoom

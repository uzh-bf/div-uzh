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
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <>
        <IconButton
          style={{
            position: 'fixed',
            right: '10px',
            top: '10px',
            zIndex: 1,
          }}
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
                style={{
                  cursor: 'zoom-out',
                  width: 'auto',
                  height: 'auto',
                  maxWidth: '100%',
                  maxHeight: '85vh',
                  objectFit: 'contain',
                }}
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

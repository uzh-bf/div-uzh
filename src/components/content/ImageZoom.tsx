import { Box } from '@material-ui/core'
import IconButton from '@material-ui/core/IconButton'
import Modal from '@material-ui/core/Modal'
import Zoom from '@material-ui/core/Zoom'
import CloseIcon from '@material-ui/icons/Close'
import React from 'react'

// fluid={props.screenshot.childImageSharp.fluid} removed form image
interface ImageZoomProps {
  open: boolean
  onClose: any
  screenshot: string
}
const ImageZoom = ({ open, onClose, screenshot }: ImageZoomProps) => {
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
        <Box width={'80%'} maxWidth={'1600px'}>
          <IconButton
            style={{ position: 'absolute', right: '5px', top: '5px' }}
            onClick={onClose}
          >
            <CloseIcon />
          </IconButton>
          <Box onClick={onClose}>
            <img
              src={screenshot}
              style={{ cursor: 'zoom-out' }}
              alt={'screenshot'}
            />
          </Box>
        </Box>
      </Zoom>
    </Modal>
  )
}

export default ImageZoom

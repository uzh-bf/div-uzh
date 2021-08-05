import React from 'react'
import Modal from '@material-ui/core/Modal'
import Zoom from '@material-ui/core/Zoom'
import { Box } from '@material-ui/core'
import IconButton from '@material-ui/core/IconButton'
import CloseIcon from '@material-ui/icons/Close'
import Img from 'gatsby-image'

const ImageZoom = (props) => {
  return (
    <Modal
      open={props.open}
      onClose={props.onClose}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Zoom in={props.open}>
        <Box width={'80%'} maxWidth={'1600px'}>
          <IconButton
            style={{ position: 'absolute', right: '5px', top: '5px' }}
            onClick={props.onClose}
          >
            <CloseIcon />
          </IconButton>
          <Box onClick={props.onClose}>
            <Img
              style={{ cursor: 'zoom-out' }}
              alt={'screenshot'}
              fluid={props.screenshot.childImageSharp.fluid}
            />
          </Box>
        </Box>
      </Zoom>
    </Modal>
  )
}

export default ImageZoom

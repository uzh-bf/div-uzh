import CloseIcon from '@mui/icons-material/Close'
import { DialogTitle, IconButton, Typography, styled } from '@mui/material'
import React from 'react'

// styled DialogTitle component
const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  margin: 0,
  padding: theme.spacing(2),
}))

// styled IconButton component
const CloseButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  right: theme.spacing(1),
  top: theme.spacing(1),
  color: theme.palette.grey[500],
}))

function CustomDialogHeader({
  onClose,
  children,
}: {
  onClose: () => void
  children?: React.ReactNode
}) {
  return (
    <StyledDialogTitle>
      <Typography variant="h6">{children}</Typography>
      {onClose ? (
        <CloseButton aria-label="close" onClick={onClose} size="large">
          <CloseIcon />
        </CloseButton>
      ) : null}
    </StyledDialogTitle>
  )
}

export default CustomDialogHeader

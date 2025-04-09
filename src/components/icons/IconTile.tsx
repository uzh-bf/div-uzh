import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { useState } from 'react'
import { IconBundleObject } from './collection/useIcons'
import IconDialog from './IconDialog'

function IconTile({
  icon,
  language,
}: {
  icon: IconBundleObject
  language: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <Box>
      <Button
        className="relative w-full hover:bg-gray-100"
        style={{ paddingTop: '100%' }}
        onClick={() => setOpen(true)}
      >
        <Box className="absolute bottom-0 left-0 right-0 top-0">
          {icon.icon()}
        </Box>
      </Button>
      <IconDialog
        open={open}
        onClose={() => setOpen(false)}
        icon={icon}
        language={language}
      />
    </Box>
  )
}

export default IconTile

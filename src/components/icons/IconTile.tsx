import Box from '@material-ui/core/Box'
import Button from '@material-ui/core/Button'
import React, { useState } from 'react'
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
        style={{ width: '100%', paddingTop: '100%', position: 'relative' }}
        onClick={() => setOpen(true)}
      >
        <Box
          style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0 }}
        >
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

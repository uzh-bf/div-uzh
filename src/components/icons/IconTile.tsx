import { Box, Button } from '@mui/material'
import { useState } from 'react'
import { IconBundleObject } from './collection/useIcons'
import IconDialog from './IconDialog'

function IconTile({
  icon,
  messages,
  locale,
}: {
  icon: IconBundleObject
  messages: Record<string, any>
  locale: string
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
          {icon.icon(icon.id)}
        </Box>
      </Button>
      <IconDialog
        open={open}
        onClose={() => setOpen(false)}
        icon={icon}
        messages={messages}
        locale={locale}
      />
    </Box>
  )
}

export default IconTile

import { Box, Button } from '@mui/material'
import { useState } from 'react'
import IconDialog from './IconDialog'
import { IconBundleObject } from './useIcons'

function IconTile({ icon }: { icon: IconBundleObject }) {
  const [open, setOpen] = useState(false)

  return (
    <Box className="flex flex-col items-center gap-y-2">
      <Button
        className="relative w-full pt-[100%] hover:bg-gray-100"
        onClick={() => setOpen(true)}
        title={icon.name}
        aria-label={icon.name}
      >
        <Box className="absolute bottom-0 left-0 right-0 top-0">
          {icon.icon(icon.id)}
        </Box>
      </Button>
      <p className="mt-1 text-balance text-center text-sm leading-snug">
        {icon.name}
      </p>
      <IconDialog open={open} onClose={() => setOpen(false)} icon={icon} />
    </Box>
  )
}

export default IconTile

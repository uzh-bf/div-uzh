import { useEffect, useState } from 'react'

export const useMobileSizeCheck = () => {
  // TODO: replace this with material ui
  const [windowWidth, setWindowWidth] = useState(getWindowWidth())

  useEffect(() => {
    function handleResize() {
      setWindowWidth(getWindowWidth())
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (windowWidth <= 959) {
    return true
  }
  return false
}

function getWindowWidth() {
  if (typeof window !== 'undefined') {
    //Gatsby doesn't defined window in the initial build of production (works in dev)
    const { innerWidth: width } = window
    return width
  } else {
    return 959 // breakpoint for mobile (px)
  }
}

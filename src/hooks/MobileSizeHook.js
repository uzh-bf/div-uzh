import { useState, useEffect } from 'react';

export const useMobileSizeCheck = () => {
  const [windowWidth, setWindowWidth] = useState(getWindowWidth());

  useEffect(() => {
    function handleResize() {
      setWindowWidth(getWindowWidth());
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (windowWidth <= 1024) {
    return true;
  }
  return false;
}

function getWindowWidth() {
  const { innerWidth: width } = window;
  return width;
}
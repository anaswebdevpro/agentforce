import { useTheme } from 'next-themes';
import React from 'react'

const ModeToggle = () => {
    const {theme,setTheme} = useTheme();
  return (
    <div>mode-toggle</div>
  )
}

export default ModeToggle;
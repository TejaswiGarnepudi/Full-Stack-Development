import React, { useState } from 'react'

const Toggle = () => {
    const [text, setText]=useState(false);
  return (
    <div>
      <p>This is hidden text</p>
      <button onClick={()=>setText(!text)}>{text? "Show" : "Hide"}</button>
    </div>
  )
}

export default Toggle

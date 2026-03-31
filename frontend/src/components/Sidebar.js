import React, { useState } from 'react'

function Sidebar() {
    const [isOpen,setIsOpen]=useState(false)
  return (
    <div>
        {
            isOpen && <div className='overlay' onClick={()=>setIsOpen(false)}></div>
        }
        
        <div className={`${isOpen ? "sidebar open" : "sidebar"}`}>
            Sidebar
        </div>
        <button onClick={()=>setIsOpen(!isOpen)}>{!isOpen ? "Open sidebar" :"Close sidebar"}</button>
    </div>
  )
}

export default Sidebar
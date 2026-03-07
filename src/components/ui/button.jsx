
import React from "react"

export function Button({children}){
  return (
    <button style={{
      background:"#1f2937",
      color:"white",
      border:"1px solid #374151",
      padding:"10px 16px",
      borderRadius:8,
      cursor:"pointer"
    }}>
      {children}
    </button>
  )
}

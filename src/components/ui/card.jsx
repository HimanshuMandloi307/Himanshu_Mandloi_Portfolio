
import React from "react"

export function Card({children}){
  return (
    <div style={{background:"#111",border:"1px solid #222",borderRadius:12}}>
      {children}
    </div>
  )
}

export function CardContent({children}){
  return (
    <div style={{padding:20}}>
      {children}
    </div>
  )
}

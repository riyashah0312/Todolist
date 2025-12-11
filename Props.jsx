import React, { useState } from 'react'
import Child from './Child'

export default function Props() {
    const [state,setState]=useState({
        name : "riya",
        email :"riya123@gmail.com"
    })
  return (
    <div>
        <h1>Parent Comp</h1>
        <p>{state.name}</p>
        <Child data={state}/>
    </div>
  )
}

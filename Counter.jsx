import React, { useState } from 'react'

export default function counter() {
    const[state,Setstate]=useState(0)

    function Inc(){
        Setstate(state+1)
    }
  return (<div>
<h1>counter is {state}</h1>  
<button onclick={Inc}>click </button>
</div>
)}

import React from 'react'

export default function Api() {
  const[state,setState]=useState
  ({
    gender:"male",
    name:"raj",
  })

  function fetchApi(){
    fetch("https://thedogapi.com/en").then((res)=>{
      return res.json()
    }).them((data)=>{
      console.log(data.results[0].name)

      setState({
        name:data.results[0].name.first
      })
    })
  }
  return (
    <div>Api
      <h1>Api</h1>
      <button onclick={fetchApi}>click</button>
      <h1>{state.name}</h1>
    </div>
  
  )
}

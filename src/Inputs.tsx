import { useState } from 'react'

function Inputs(prop:any) {
  const comments = prop.comments
  const setComments = prop.setComments
  const [input, setInput] = useState("")
  function saveInput(event:any){
    setInput(event.target.value)
  }

  function addComment(){
    setComments([...comments,{user:"You",comment:input}])
  }

  return (
    <div>
        <input placeholder='Write a comment...' onChange={saveInput}></input>
        <button id="post" onClick={addComment}>Post</button>
    </div>
  )
}

export default Inputs

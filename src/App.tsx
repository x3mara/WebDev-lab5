import Inputs from './Inputs'
import Comment from './Comment'
import { useState } from 'react'

function App() {
  const [comments, setComments] = useState(
    [
      {user:"Sara", comment:"You're so sigma!"},
      {user:"Omar", comment:"ong"},
      {user:"Ali", comment:"fr"}
    ]
  )

  return (
    <div className="main">
      Comments ({comments.length})
      <Inputs comments={comments} setComments={setComments} />
      <div className='comments'>
        {comments.map(ma=>{
          return <Comment comment = {ma.comment} user = {ma.user} />
        })}
      </div>
    </div>
  )
}

export default App

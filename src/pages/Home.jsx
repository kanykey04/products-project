import React from 'react'
import {useDispatch, useSelector} from "react-redux"
import { addTimer, addText } from '../redux/counter/counterSlice'
import { useState } from 'react'

function Home() {
    const dispatch = useDispatch()
    const {timer} = useSelector((state) => state.count)
    const [title, setTitle] = useState("")

    
  return (
    <div>
      Home
      
      <button onClick={() => dispatch(addTimer())}>Add</button> <br/>
      <input type="text" value={title} onChange={(e)=> setTitle(e.target.value)} />

      <button onClick={()=> dispatch(addText(title))}>Send</button>
    </div>
  )
}

export default Home

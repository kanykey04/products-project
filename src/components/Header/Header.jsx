import React from 'react'
import {Link} from "react-router-dom"
import {useSelector} from "react-redux"

function Header() {
  const {timer, text} = useSelector((state) => state.count)
  return (
    <div style={{backgroundColor:text}}>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <h1>{timer}</h1>
    
    </div>
  )
}

export default Header

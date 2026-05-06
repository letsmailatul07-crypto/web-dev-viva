import React, { useContext } from 'react'
import { UserContext } from '../context/UserContext'

const Child = () => {

  const data = useContext(UserContext)

  return (
    <div>
      <h2>Child Component</h2>

      <h3>Name : {data}</h3>
    </div>
  )
}

export default Child
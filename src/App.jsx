import React from 'react'
import Counter from './components/Counter'
import Parent from './components/Parent'
import { UserContext } from './context/UserContext'

const App = () => {

  const name = "atul"

  return (
    <div>

      <UserContext.Provider value={name}>
        <Parent />
      </UserContext.Provider>

      <hr />

      <Counter />

    </div>
  )
}

export default App
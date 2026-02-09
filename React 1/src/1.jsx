import React from 'react'

const App = () => {
  let username = "Sarthak"

  const changeHandler = () => {
    username = "Ankur";
    console.log(username);
  }
  return (
    <div>
      <h1>Username</h1>
      <h2>{username}</h2>
      <button onClick={changeHandler}>Change Name</button>
    </div>
  )
}

export default App
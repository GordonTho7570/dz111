import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  const add = () => {
    if (count < 15) setCount(count + 5)
  }

  const remove = () => {
    if (count > 0) setCount(count - 5)
  }

  return (
    <div>
      <h1>Счетчик: {count}</h1>
      <button onClick={add}>+5</button>
      <button onClick={remove}>-5</button>
    </div>
  )
}

export default App
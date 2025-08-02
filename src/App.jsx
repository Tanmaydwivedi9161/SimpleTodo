import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SimpleTodo from './components/SimpleTodo/SimpleTodo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <SimpleTodo/>
    </>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { MyProvider } from './components/MyContext'
import Counter from './components/Counter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <MyProvider>
      <Counter/>
     </MyProvider>
    </>
  )
}

export default App

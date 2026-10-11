// import { useState } from 'react'
import { MENU } from './data'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import { MenuList } from './components/MenuList'

function App({}) {
  // const [count, setCount] = useState(0)

  return (
    <>
     <MenuList items={MENU} />
    </>
  )
}

export default App

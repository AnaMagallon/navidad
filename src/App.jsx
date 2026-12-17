import Copa from './components/Copa'
import Tronco from './components/Tronco'
import Maceta from './components/Maceta'
import Boton from './components/Boton'
import './App.css'
import { useState } from 'react'

function App() {

  const [encendido, setEncendido] = useState(false)

  function encender() {
    setEncendido(!encendido) 
  }

  return (
    <div className="arbol">
      <h1>FELIZ NAVIDAD 2026</h1>
      <Copa encendido={encendido}/>
      <Tronco/>
      <Maceta/>
      <Boton encender={encender}/>
    </div>
  )
}

export default App

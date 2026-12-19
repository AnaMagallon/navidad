//Importa el resto de componentes, los estilos y el hook useState de React
import Copa from './components/Copa'
import Tronco from './components/Tronco'
import Maceta from './components/Maceta'
import Boton from './components/Boton'
import './App.css'
import { useState } from 'react'

//Componente principal de la aplicación
function App() {
  //Estado que controla si las luces del árbol están encendidas o apagadas
  const [encendido, setEncendido] = useState(false)

  //Función que cambia el estado de las luces del árbol
  function encender() {
    setEncendido(!encendido) 
  }

  //Renderiza la interfaz completa del árbol de Navidad, pasa el estado y la función como props a los componentes Copa y Boton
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

//Exporta el componente App
export default App

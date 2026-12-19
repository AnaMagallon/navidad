//Importa los estilos del componente
import '../styles/Boton.css'

//Componente que representa el botón que enciende o apaga las luces del árbol de Navidad
//Recibe como prop la función encender que cambia el estado de las luces del árbol al hacer click en el botón
function Boton({encender}) {

  //Renderiza el botón y ejecuta la función encender al hacer click en él
  return (
    <button onClick={encender} className="boton">
      MAGIA
    </button>
  )
}

//Exporta el componente Boton
export default Boton
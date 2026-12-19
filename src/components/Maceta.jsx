//Importa los estilos del componente
import '../styles/Maceta.css'

//Componente que representa la maceta del árbol de Navidad
function Maceta() {

  //Renderiza los cuadrados que representan la maceta, 2 filas de 5 cuadrados
  return (
    <div className="contenedor-maceta">
      <div className="maceta"/><div className="maceta"/><div className="maceta"/><div className="maceta"/><div className="maceta"/>
      <div className="maceta"/><div className="maceta"/><div className="maceta"/><div className="maceta"/><div className="maceta"/>
    </div>
  )
}

//Exporta el componente Maceta
export default Maceta
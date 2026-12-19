//Importa los estilos del componente
import '../styles/Tronco.css'

//Componente que representa el tronco del árbol de Navidad
function Tronco() {

  //Renderiza los cuadrados que representan el tronco, 5 filas de 3 cuadrados
  return (
    <div className="contenedor-tronco">
      <div className="tronco"/> <div className="tronco"/> <div className="tronco"/>
      <div className="tronco"/> <div className="tronco"/> <div className="tronco"/>
      <div className="tronco"/> <div className="tronco"/> <div className="tronco"/>
      <div className="tronco"/> <div className="tronco"/> <div className="tronco"/>
      <div className="tronco"/> <div className="tronco"/> <div className="tronco"/>
    </div>
  )
}

//Exporta el componente Tronco
export default Tronco
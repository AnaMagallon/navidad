//Importa los estilos del componente
import '../styles/Copa.css'

//Componente que representa la copa del árbol de Navidad
//Recibe como prop el estado encendido que indica si las luces del árbol están encendidas o apagadas
function Copa({encendido}) {

    //Renderiza la copa del árbol de Navidad con luces encendidas o apagadas según el estado recibido como prop
    if(encendido) {
        return (
            <div>
                <div className="contenedor-copa">

                    <div className="fila">
                        <div className="encendido"></div>
                    </div>

                    <div className="fila">
                        <div className="encendido"/>
                        <div className="copa"/>
                        <div className="copa"/>
                    </div>

                    <div className="fila">
                        <div className="copa"/>
                        <div className="encendido"/>
                        <div className="copa"/>
                    </div>

                    
                    <div className="fila">
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="encendido"/>
                        <div className="copa"/>
                        <div className="copa"/>
                    </div>

                    <div className="fila">
                        <div className="encendido"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="encendido"/>
                        <div className="copa"/>
                    </div>

                    <div className="fila">
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="encendido"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="encendido"/>
                        <div className="copa"/>
                    </div>

                    <div className="fila">
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="encendido"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="encendido"/>
                    </div>
                </div>
            </div>
         )
    }
    else{
        return (
            <div>
                <div className="contenedor-copa">

                    <div className="fila">
                        <div className="copa"></div>
                    </div>

                    <div className="fila">
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                    </div>

                    <div className="fila">
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                    </div>

                    
                    <div className="fila">
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                    </div>

                    <div className="fila">
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                    </div>

                    <div className="fila">
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                    </div>

                    <div className="fila">
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                        <div className="copa"/>
                    </div>
                </div>
            </div>
        )
    }
  
}

//Exporta el componente Copa
export default Copa
import '../styles/Copa.css'

function Copa({encendido}) {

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

export default Copa
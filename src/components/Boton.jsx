import '../styles/Boton.css'

function Boton({encender}) {

  return (
    <button onClick={encender} className="boton">
      MAGIA
    </button>
  )
}

export default Boton
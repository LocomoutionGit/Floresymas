import { Link,useNavigate } from "react-router-dom";


export default function Servicios() {
  return (
    <div>
        <h2>Servicios</h2>
        <Link to={`/TiendaOnline`}><button>← Volver</button></Link>
    </div>
  )
}

import { Link, useParams, useLocation } from "react-router-dom"

const Detalles = () => {
  const { id } = useParams();
  const location = useLocation();
  const producto = location.state?.producto;

  if (!producto) {
    return (
      <div>
        <p>No se pudo cargar el producto</p>
        <Link to="/TiendaOnline">
          <button>Volver a TiendaOnline</button>
        </Link>
      </div>
    )
  }
  return (
    <div class='detalles'>
      <h2>Detalles del Producto {id}</h2>
      <ul>
          <li key={producto.id}>
              <h3>{producto.nombre}</h3>
              <p><strong>Descripción: </strong>{producto.descripcion}</p>
              <img src={producto.imagen} alt={producto.nombre} width="30%" />
              <p>Precio: ${producto.precio.toFixed(3)}</p>
          </li>
          <hr />
          <Link to={`/TiendaOnline`}><button>← Volver</button></Link>
      </ul>
    </div>
  );
}; export default Detalles;
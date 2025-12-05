import { Link, useParams, useLocation } from "react-router-dom"
import styled from "styled-components";

const Detalles = () => {
  const { id } = useParams();
  const location = useLocation();
  const producto = location.state?.producto;

  if (!producto) {
    return (
      <div>
        <p>No se pudo cargar el producto</p>
        <Link to="/ListaProductos">
          <BotonEstilizado>← Volver</BotonEstilizado>
        </Link>
      </div>
    )
  }
  return (
    <div className="container-md py-3">
      <h2 className="mb-3">Detalles del Producto {id}</h2>
      <div className="row align-items-start g-0 mb-4">
        
        <div className="col-md-6">

          <div className="card border-0">
            <div className="card-body text-center p-2">
              <img
                src={producto.imagen}
                alt={producto.nombre} width="30%"
                className="img-fluid rounded w-75"
                />
            </div>
          </div>

        </div>
      
        <div className="col-md-6">

          <div className="card border-0">
            <div className="card-body p-1">
              
              <h4 className="text-primary mb-2">{producto.nombre}</h4>

              <div className="mb-2">
                <strong>Descripción:</strong>
                <p className="card-text mb-1">{producto.descripcion}</p>
              </div>

              <div className="mb-2">
                <strong>Categoría:</strong>
                <span className="badge bg-secondary ms-1">{producto.categoria}</span>
              </div>

              <div className="mb-3">
                <strong>Precio:</strong>
                <h5 className="text-success d-inline ms-1">${producto.precio}</h5>
              </div>

            </div>
          </div>

        </div>
      
      </div>

      <Link to={`/ListaProductos`}>
        <BotonEstilizado>← Volver</BotonEstilizado>
      </Link>

    </div>
  );
}; export default Detalles;

const BotonEstilizado = styled.button`
  background: white;
  color: black; 
  border: 1px solid black;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #31312eff;
    color: white;
    }
  `;
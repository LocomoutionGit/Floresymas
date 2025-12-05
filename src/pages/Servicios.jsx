import { Link } from "react-router-dom";
import styled from "styled-components";

export default function Servicios() {
  return (
    <div className="p-2">
      <h1 className="text-success">Servicios</h1>
      <div className="p-2">
        <div>La calidad de nuestros productos se complementa con la calidad de nuestros servicios. Te dejamos una lista de los principales pedidos que hacen nuestros clientes: </div>
        <ul>
          <li>Diseño y armado de jardines ornamentales</li>
          <li>Casamientos</li>
          <li>Eventos corporativos</li>
        </ul>
        <br/>
        <div>Contactanos a nuestro whatsapp: +54911-1234-5678 </div>
      </div>
      <Link to={`/ListaProductos`}>
        <BotonEstilizado>← Volver</BotonEstilizado>
      </Link>
    </div>
  )
}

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
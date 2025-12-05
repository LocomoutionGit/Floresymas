import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from '../context/AuthContext';
import { useCartContext } from '../context/CartContext';
import styled from "styled-components";
import { toast } from "react-toastify";
import { FaRegTrashAlt, FaRegPlusSquare, FaRegMinusSquare } from "react-icons/fa";

export default function Pagar() {
  const { usuario } = useAuthContext();
  const { carrito, total, vaciarCarrito, quitarCantidad, agregarCantidad, eliminarDelCarrito } = useCartContext();
  const navigate = useNavigate();

  const tokenActual = localStorage.getItem('authToken');

  // Función para finalizar compra
  const comprar = () => {
    toast.success("¡Compra realizada con éxito!");
    vaciarCarrito(); // Limpiar carrito después de comprar
    navigate("/ListaProductos");
  };

  return (
    <div>
      {/* Info del usuario */}
      <h2 className="p-3 text-success">Carrito de {usuario.nombre}</h2>

      {/* Carrito */}
      <div className="p-3">
        <h2 className="mb-4 p-3 text-primary-emphasis bg-primary-subtle
        border border-primary-subtle rounded-4 w-25">
          Tu compra:
        </h2>

        {carrito.length > 0 ? (
          <>
            {carrito.map((producto) => {
              const cantidad = Number(producto.cantidad || 1);
              const precioUnitario = Number(producto.precio || 0);
              const subtotal = cantidad * precioUnitario;
              return (
                <div key={producto.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <img src={producto.imagen} alt={producto.nombre} width="60" />
                  <div>
                    <div className="fs-5 fw-bold text-primary">{producto.nombre}</div>
                    <div>Precio unidad: ${Number(precioUnitario).toFixed(3)}</div>
                    <div className="border-bottom">
                      Cantidad: {cantidad}
                      
                      <button 
                        style={{ background: 'transparent', border: 'none',  marginBottom: '4px', marginLeft:'2px', cursor: 'pointer'}}
                        onClick={() => agregarCantidad(producto.id)}>
                          <FaRegPlusSquare />
                      </button>
                      <button
                        style={{ background: 'transparent', border: 'none', marginBottom: '4px', cursor: 'pointer'}}
                        onClick={() => quitarCantidad(producto.id)}>
                          <FaRegMinusSquare />
                      </button>
                      <button
                        style={{ border: 'none', marginLeft:'5px', cursor: 'pointer', backgroundColor: '#ff4444', borderRadius:'5px'}} 
                        onClick={() => eliminarDelCarrito (producto.id)}>
                          <FaRegTrashAlt />
                      </button>

                    </div>
                    <div className="mb-4"><strong>Subtotal: ${Number(subtotal).toFixed(3)}</strong></div>
                  </div>
                </div>
              );
            })}
            <h3 className="fs-4 fw-bold text-dark bg-info border rounded-4 shadow-sm p-3 w-25">Total a pagar: ${Number(total).toFixed(3)}</h3>
            <div className="p-2">
              <BotonEstilizado1 onClick={vaciarCarrito}>
                Vaciar Carrito
              </BotonEstilizado1>
            </div>
          </>
          
        ) : (
          <p>No hay productos en el carrito</p>
        )}
      </div>

      <div className="p-2">
        {carrito.length > 0 && (
          <BotonEstilizado2 onClick={comprar}>Confirmar y Pagar</BotonEstilizado2>
        )}

        <Link to="/ListaProductos">
          <BotonEstilizado3>
            {carrito.length > 0 ? "Seguir Comprando" : "← Volver a Tienda"}
          </BotonEstilizado3>
        </Link>
      </div>
    </div>
  );
}

const BotonEstilizado1 = styled.button`
  background: #ff4444;
  color: white; 
  border: 1px solid black;
  padding: 10px 120px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #ff4444;
    color: black;
    }
  `;

const BotonEstilizado2 = styled.button`
  background: #378130ff;
  color: white; 
  border: 1px solid black;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #378130ff;
    color: gold;
    }
  `;

const BotonEstilizado3 = styled.button`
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
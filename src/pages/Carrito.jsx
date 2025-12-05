import { useNavigate } from "react-router-dom";
import { useCartContext } from "../context/CartContext";

export default function CarritoCompras() {
  const { carrito, vaciarCarrito, eliminarDelCarrito, agregarCantidad, quitarCantidad, total } = useCartContext();

  const navigate = useNavigate();

  const irAPagar = () => {
    navigate("/Pagar", { state: { carrito } });
  };

  return (
    <div>
      <hr />
      <h2>Carrito de Compras</h2>
      {carrito.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
            {carrito.map((item) => (
                <div key={item.id}>
                    {item.nombre} - ${Number(item.precio).toFixed(3)}
                    (Cantidad: {item.cantidad || 1})
                    <button onClick={() => quitarCantidad(item.id)}>-</button>
                    <button onClick={() => agregarCantidad(item.id)}>+</button>
                    <button
                        style={{ marginTop: '2px', marginLeft:'4px', padding: '2px 4px', cursor: 'pointer', backgroundColor: '#ff4444', color: 'Black' }} 
                        onClick={() => eliminarDelCarrito (item.id)}>
                            X
                    </button> 
                </div>
            ))}
            <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#f5f5f5', fontWeight: 'bold' }}>
                <hr />
                Total: ${Number(total).toFixed(3)}
            </div>
            <button onClick={vaciarCarrito} style={{ marginTop: '10px', padding: '5px 10px', cursor: 'pointer', backgroundColor: '#ff4444', color: 'Black' }}>
                Vaciar Carrito
            </button>
            <button onClick={irAPagar} style={{ marginTop: '10px', marginLeft: '30px', padding: '5px 10px', cursor: 'pointer', backgroundColor: '#378130ff', color: 'White' }}>
                Pagar
            </button>

        </>
      )}
    </div>
  );
}
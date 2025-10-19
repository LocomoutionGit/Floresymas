import { useNavigate } from "react-router-dom";

export default function Carrito({ carrito, setCarrito }) {
  
    const navigate = useNavigate();

    const eliminarProducto = (indiceAEliminar) => {
        const carritoCopiado = [...carrito]; // Crea una copia
        carritoCopiado.splice(indiceAEliminar, 1); // Elimina 1 producto en el índice especificado
        setCarrito(carritoCopiado)
    };

    const vaciarCarrito = () => {
        setCarrito([]);
    };

    const irAPagar = () => {
        navigate("/pagar", { state: { carrito } });
    };

    const total = carrito.reduce((sum, item) => sum + item.precio, 0);

    return (
        <div>
            <hr />
            <h2>Carrito de Compras</h2>
            {carrito.length === 0 ? (
                <p>El carrito está vacío</p>
            ) : (
                <>
                    {carrito.map((producto, index) => (
                        <p key={index}>
                            {producto.nombre} - ${producto.precio.toFixed(3)}
                            <button
                            style={{ marginTop: '2px', marginLeft:'4px', padding: '2px 4px', cursor: 'pointer', backgroundColor: '#ff4444', color: 'Black' }} 
                            onClick={() => eliminarProducto (index)}>
                                X
                            </button> 
                        </p>
                    ))}

                    {/* Muestra el total de la compra */}
                    <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#f5f5f5', fontWeight: 'bold' }}>
                        Total: ${total.toFixed(3)}
                        <button 
                        onClick={irAPagar}
                        style={{ marginTop: '10px', marginLeft: '30px', padding: '5px 10px', cursor: 'pointer', backgroundColor: '#378130ff', color: 'white' }}>
                            Pagar
                    </button>
                    </div>
                    
                    <button
                    onClick={vaciarCarrito}
                    style={{ marginTop: '10px', padding: '5px 10px', cursor: 'pointer', backgroundColor: '#ff4444', color: 'white' }}>
                        Vaciar Carrito
                    </button>
                </>
            )}
        </div>
    );
}
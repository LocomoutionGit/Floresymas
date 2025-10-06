import {useState, useEffect} from 'react'

export default function ListaProductos({agregarCarrito}) {
    
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState (true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://68d483d7214be68f8c696f39.mockapi.io/articulos")
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            setProductos(datos);
            setCargando(false);
        })
        .catch((error) => {
            console.error("Error!", error);
            setError("Hubo un problema al cargar los productos.");
            setCargando(false);
        });
    }, []);

    if (cargando) return <p>Cargando productos...</p>;
    if (error) return <p>{error}</p>;
  
    return (
        <div>
            <h2>Nuestros Productos</h2>
            {productos.map((producto) => (
                <div key={producto.id} className="listaProductos">
                    <ul>
                        <li><h3>{producto.nombre}</h3></li>
                        <li><img src={producto.imagen} width="50%"></img></li>
                        <li>{producto.descripcion}</li>
                        <hr />
                        <li>${producto.precio.toFixed(3)}</li>          
                        <button
                        style={{ marginTop: '2px', padding: '3px 6px', cursor: 'pointer', backgroundColor: '#378130ff', color: 'white' }} 
                        onClick={() => agregarCarrito(producto)}>
                            +
                        </button>
                    </ul>
                </div>
            ))}
        </div>
  )
}

import { useState, useEffect } from "react";
import Carrito from "./Carrito";
import ListaProductos from "./ListaProductos";

function Layout({ children }) {
  return (
    <div id="tarjeta">
      <header>
        <h1>Tienda Online</h1>
      </header>
      <main>{children}</main>
      <footer id="footer"> 
        © 2025 Tienda Online - Todos los derechos reservados
      </footer>
    </div>
  );
}

export default function TiendaOnline() {

  const [carrito, setCarrito] = useState([]);

  const agregarCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  return (
    <Layout>
      <ListaProductos agregarCarrito={agregarCarrito} />
      <Carrito carrito={carrito} setCarrito={setCarrito} />
    </Layout>
  );
}
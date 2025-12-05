import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from "../context/AuthContext";

export default function RutaProtegida({ children, soloAdmin = false }) {
  const { usuario, cargando } = useAuthContext();
  const location = useLocation();

  if (cargando) {
    return <div>Cargando...</div>;
  }
 
  if (!usuario) {
    // Pasa el state actual (que contiene el carrito) a /login
    return <Navigate to="/Iniciar-Sesion" state={location.state} replace />;
  }

  if (soloAdmin && usuario.nombre !== "admin") {
    return <Navigate to="/ListaProductos" replace />;
  }
  return children;
};
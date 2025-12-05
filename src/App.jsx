import Inicio from "./pages/Inicio";
import Servicios from "./pages/Servicios";
import ListaProductos from "./pages/ListaProductos";
import Detalles from "./pages/Detalles";
import Pagar from "./pages/Pagar";
import RutaProtegida from "./pages/RutaProtegida";
import IniciarSesion from "./pages/IniciarSesion";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ProductProvider } from "./context/ProductContext";
import Dashboard from "./pages/Dashboard";
import FormularioProducto from "./components/FormularioProducto";
import EliminarProducto from "./components/EliminarProducto";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./App.css"
import Layout from "./components/Layout";

export default function App() {
  return (
    <div>
      <AuthProvider>
        <CartProvider>
          <ProductProvider>
            <Layout>
              <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path='/ListaProductos' element={<ListaProductos />} />
                <Route path="/servicios" element={<Servicios />} />
                <Route path="/Detalles/:categoria/:id" element={<Detalles />} />
                <Route path="/Iniciar-Sesion" element={<IniciarSesion />} />
                <Route path="/Dashboard" element={
                  <RutaProtegida soloAdmin={true}> <Dashboard /> </RutaProtegida>}/>
                <Route path="/Pagar" element={
                  <RutaProtegida> <Pagar /> </RutaProtegida>}/>
                <Route path="/Formulario-Producto" element={
                  <RutaProtegida soloAdmin={true}> <FormularioProducto /> </RutaProtegida>}/>
                <Route path="/Eliminar-Producto" element={
                  <RutaProtegida soloAdmin={true}> <EliminarProducto /> </RutaProtegida>}/>
              </Routes>
              <ToastContainer
                      position="bottom-center"
                      autoClose={3000}
                      hideProgressBar={false}
                      closeOnClick
                      draggable
                      pauseOnHover
              />
            </Layout>
          </ ProductProvider>
        </ CartProvider>
      </ AuthProvider>
    </div>
  )
}
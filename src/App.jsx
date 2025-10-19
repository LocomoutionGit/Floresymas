import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import TiendaOnline from "./pages/TiendaOnline";
import Navbar from "./pages/Navbar";
import Inicio from './pages/Inicio';
import Detalles from './pages/Detalles';
import RutaProtegida from "./pages/RutaProtegida";
import IniciarSesion from "./pages/IniciarSesion";
import Pagar from "./pages/Pagar";
import Servicios from './pages/Servicios';
import Footer from './Footer';

import "./App.css"

export default function App() {
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usuario, setUsuario] = useState({ nombre: "", email: "" });
    
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Inicio />} />
        {/* <Route path='/servicios' element={<Servicios />} /> */}
        <Route path='/TiendaOnline' element={<TiendaOnline />} />
        <Route path='/Servicios' element={<Servicios />} />
        <Route path='/Detalles/:categoria/:id' element={<Detalles />} />
        <Route path="/iniciar-sesion" element={<IniciarSesion
              setIsAuthenticated={setIsAuthenticated}
              setUsuario={setUsuario}
            />
          }
        />
        <Route path="/pagar" element={ <RutaProtegida isAuthenticated={isAuthenticated}>
              <Pagar
                setIsAuthenticated={setIsAuthenticated}
                setUsuario={setUsuario}
                usuario={usuario}
              />
            </RutaProtegida>
          }
        />
      </Routes>
      <Footer />
    </div>
  )
}
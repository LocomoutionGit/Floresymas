import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav>
            <ul>
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/TiendaOnline">TiendaOnline</Link></li>
                <li><Link to= "/Servicios">Servicios</Link></li>
            </ul>
        </nav>
    );
}
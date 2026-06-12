import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="navbar-brand">
        <span className="logo-icon">🌱</span>
        Agrotis
      </a>
      <ul className="navbar-nav">
        <li>
          <NavLink to="/produtores" className={({ isActive }) => isActive ? 'active' : ''}>
            Produtores
          </NavLink>
        </li>
        <li>
          <NavLink to="/indicadores" className={({ isActive }) => isActive ? 'active' : ''}>
            Indicadores
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

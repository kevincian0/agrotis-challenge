import { Link } from 'react-router-dom'

export default function AppHeader() {
  return (
    <header className="app-header">
      <Link to="/produtores" className="app-logo">
        <svg width="24" height="24" viewBox="0 0 24 22" fill="none">
          <polygon points="12,1 23,21 1,21" fill="currentColor" opacity="0.9"/>
          <polygon points="12,7 19,21 5,21" fill="white" opacity="0.35"/>
        </svg>
        AGROTIS
      </Link>
      <nav className="app-nav">
        <Link to="/indicadores">Indicadores</Link>
      </nav>
    </header>
  )
}

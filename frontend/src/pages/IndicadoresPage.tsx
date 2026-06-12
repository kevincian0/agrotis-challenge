import { useNavigate } from 'react-router-dom'
import AppHeader from '../components/AppHeader'
import LaboratorioIndicadores from '../components/LaboratorioIndicadores'

export default function IndicadoresPage() {
  const navigate = useNavigate()
  return (
    <div className="app">
      <AppHeader />
      <div className="page-container">
        <div className="sub-header">
          <div className="breadcrumb">
            <button className="breadcrumb-link" onClick={() => navigate('/produtores')}>
              ‹ Teste Front-End
            </button>

            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Indicadores</span>
          </div>
        </div>
        <LaboratorioIndicadores />
      </div>
    </div>
  )
}

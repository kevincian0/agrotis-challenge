import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ProdutoresPage from './pages/ProdutoresPage'
import ProdutorFormPage from './pages/ProdutorFormPage'
import IndicadoresPage from './pages/IndicadoresPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/produtores" replace />} />
        <Route path="/produtores" element={<ProdutoresPage />} />
        <Route path="/produtores/novo" element={<ProdutorFormPage />} />
        <Route path="/produtores/:id/editar" element={<ProdutorFormPage />} />
        <Route path="/indicadores" element={<IndicadoresPage />} />
      </Routes>
    </BrowserRouter>
  )
}

import axios from 'axios'
import type {
  ProdutorRequest,
  ProdutorResponse,
  PessoaDTO,
  LaboratorioAgrupamento,
  AgrupamentoFiltros,
} from '../types'

const http = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Produtores
export const getProdutores = () =>
  http.get<ProdutorResponse[]>('/produtores').then(r => r.data)

export const getProdutorById = (id: number) =>
  http.get<ProdutorResponse>(`/produtores/${id}`).then(r => r.data)

export const createProdutor = (data: ProdutorRequest) =>
  http.post<ProdutorResponse>('/produtores', data).then(r => r.data)

export const updateProdutor = (id: number, data: ProdutorRequest) =>
  http.put<ProdutorResponse>(`/produtores/${id}`, data).then(r => r.data)

export const deleteProdutor = (id: number) =>
  http.delete(`/produtores/${id}`)

// Propriedades
export const getPropriedades = () =>
  http.get<PessoaDTO[]>('/propriedades').then(r => r.data)

// Laboratorios
export const getLaboratorios = () =>
  http.get<PessoaDTO[]>('/laboratorios').then(r => r.data)

export const getAgrupamento = (filtros: Partial<AgrupamentoFiltros>) => {
  const params = new URLSearchParams()
  if (filtros.dataInicialStart) params.append('dataInicialStart', filtros.dataInicialStart)
  if (filtros.dataInicialEnd) params.append('dataInicialEnd', filtros.dataInicialEnd)
  if (filtros.dataFinalStart) params.append('dataFinalStart', filtros.dataFinalStart)
  if (filtros.dataFinalEnd) params.append('dataFinalEnd', filtros.dataFinalEnd)
  if (filtros.observacoes) params.append('observacoes', filtros.observacoes)
  params.append('minProdutores', String(filtros.minProdutores ?? 0))
  return http.get<LaboratorioAgrupamento[]>(`/laboratorios/agrupamento?${params}`).then(r => r.data)
}

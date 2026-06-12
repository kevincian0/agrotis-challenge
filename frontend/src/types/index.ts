export interface PessoaDTO {
  id: number
  nome: string
  inscricaoFiscal: string
  endereco: string
}

export interface ProdutorResponse {
  id: number
  nome: string
  inscricaoFiscal: string
  endereco: string
  dataInicial: string | null
  dataFinal: string | null
  observacoes: string | null
  laboratorio: PessoaDTO
  propriedades: PessoaDTO[]
  valorPagamento: number
}

export interface ProdutorRequest {
  nome: string
  inscricaoFiscal?: string | null
  endereco?: string | null
  dataInicial: string | null
  dataFinal: string | null
  observacoes: string | null
  laboratorio: { id: number }
  propriedades: { id: number }[]
}

export interface LaboratorioAgrupamento {
  id: number
  nome: string
  quantidadePessoas: number
  valorPagamento: number
}

export interface AgrupamentoFiltros {
  dataInicialStart: string
  dataInicialEnd: string
  dataFinalStart: string
  dataFinalEnd: string
  observacoes: string
  minProdutores: number
}

import { useState, useEffect } from 'react'
import Select from 'react-select'
import Modal from './Modal'
import { getPropriedades, getLaboratorios, createProdutor, updateProdutor } from '../api/api'
import type { PessoaDTO, ProdutorResponse, ProdutorRequest } from '../types'

interface Props {
  produtor?: ProdutorResponse | null
  onClose: () => void
  onSaved: () => void
}

interface SelectOption {
  value: number
  label: string
}

function toDatetimeLocal(iso: string | null): string {
  if (!iso) return ''
  return iso.slice(0, 16)
}

function toISOString(val: string): string | null {
  if (!val) return null
  return new Date(val).toISOString()
}

export default function ProdutorForm({ produtor, onClose, onSaved }: Props) {
  const isEdit = !!produtor

  const [nome, setNome] = useState(produtor?.nome ?? '')
  const [inscricaoFiscal, setInscricaoFiscal] = useState(produtor?.inscricaoFiscal ?? '')
  const [endereco, setEndereco] = useState(produtor?.endereco ?? '')
  const [dataInicial, setDataInicial] = useState(toDatetimeLocal(produtor?.dataInicial ?? null))
  const [dataFinal, setDataFinal] = useState(toDatetimeLocal(produtor?.dataFinal ?? null))
  const [observacoes, setObservacoes] = useState(produtor?.observacoes ?? '')
  const [laboratorioSel, setLaboratorioSel] = useState<SelectOption | null>(
    produtor ? { value: produtor.laboratorio.id, label: produtor.laboratorio.nome } : null
  )
  const [propriedadesSel, setPropriedadesSel] = useState<SelectOption[]>(
    produtor?.propriedades.map(p => ({ value: p.id, label: p.nome })) ?? []
  )

  const [labOptions, setLabOptions] = useState<SelectOption[]>([])
  const [propOptions, setPropOptions] = useState<SelectOption[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    Promise.all([getPropriedades(), getLaboratorios()]).then(([props, labs]) => {
      setPropOptions(props.map((p: PessoaDTO) => ({ value: p.id, label: p.nome })))
      setLabOptions(labs.map((l: PessoaDTO) => ({ value: l.id, label: l.nome })))
    })
  }, [])

  function validate(): boolean {
    const e: Record<string, string> = {}
    if (!nome.trim()) e.nome = 'Nome é obrigatório'
    if (!inscricaoFiscal.trim()) e.inscricaoFiscal = 'Inscrição Fiscal é obrigatória'
    if (!endereco.trim()) e.endereco = 'Endereço é obrigatório'
    if (!laboratorioSel) e.laboratorio = 'Laboratório é obrigatório'
    if (dataInicial && dataFinal && new Date(dataFinal) < new Date(dataInicial)) {
      e.dataFinal = 'Data Final não pode ser anterior à Data Inicial'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setError(null)
    try {
      const payload: ProdutorRequest = {
        nome,
        inscricaoFiscal,
        endereco,
        dataInicial: toISOString(dataInicial),
        dataFinal: toISOString(dataFinal),
        observacoes: observacoes || null,
        laboratorio: { id: laboratorioSel!.value },
        propriedades: propriedadesSel.map(p => ({ id: p.value })),
      }
      if (isEdit) {
        await updateProdutor(produtor!.id, payload)
      } else {
        await createProdutor(payload)
      }
      onSaved()
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message
      setError(msg ?? 'Ocorreu um erro. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const footer = (
    <>
      <button className="btn btn-secondary" type="button" onClick={onClose}>
        Cancelar
      </button>
      <button className="btn btn-primary" type="submit" form="produtor-form" disabled={loading}>
        {loading ? <span className="spinner" /> : null}
        {isEdit ? 'Salvar Alterações' : 'Cadastrar'}
      </button>
    </>
  )

  return (
    <Modal
      title={isEdit ? 'Editar Produtor' : 'Novo Produtor'}
      onClose={onClose}
      footer={footer}
    >
      <form id="produtor-form" onSubmit={handleSubmit} noValidate>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="section-divider">Dados Pessoais</div>
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Nome <span className="required">*</span></label>
            <input
              type="text"
              value={nome}
              onChange={e => setNome(e.target.value)}
              placeholder="Nome completo"
            />
            {errors.nome && <span className="form-error">{errors.nome}</span>}
          </div>

          <div className="form-group">
            <label>Inscrição Fiscal <span className="required">*</span></label>
            <input
              type="text"
              value={inscricaoFiscal}
              onChange={e => setInscricaoFiscal(e.target.value)}
              placeholder="CPF ou CNPJ"
            />
            {errors.inscricaoFiscal && <span className="form-error">{errors.inscricaoFiscal}</span>}
          </div>

          <div className="form-group">
            <label>Endereço <span className="required">*</span></label>
            <input
              type="text"
              value={endereco}
              onChange={e => setEndereco(e.target.value)}
              placeholder="Rua, número, cidade"
            />
            {errors.endereco && <span className="form-error">{errors.endereco}</span>}
          </div>
        </div>

        <div className="section-divider">Período</div>
        <div className="form-grid">
          <div className="form-group">
            <label>Data Inicial</label>
            <input
              type="datetime-local"
              value={dataInicial}
              onChange={e => setDataInicial(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Data Final</label>
            <input
              type="datetime-local"
              value={dataFinal}
              onChange={e => setDataFinal(e.target.value)}
            />
            {errors.dataFinal && <span className="form-error">{errors.dataFinal}</span>}
          </div>

          <div className="form-group full-width">
            <label>Observações</label>
            <textarea
              value={observacoes}
              onChange={e => setObservacoes(e.target.value)}
              placeholder="Informações adicionais..."
            />
          </div>
        </div>

        <div className="section-divider">Vínculos</div>
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Laboratório <span className="required">*</span></label>
            <Select
              classNamePrefix="rs"
              options={labOptions}
              value={laboratorioSel}
              onChange={opt => setLaboratorioSel(opt as SelectOption)}
              placeholder="Selecione um laboratório..."
              isClearable
              noOptionsMessage={() => 'Nenhum laboratório encontrado'}
            />
            {errors.laboratorio && <span className="form-error">{errors.laboratorio}</span>}
          </div>

          <div className="form-group full-width">
            <label>Propriedades (múltipla seleção)</label>
            <Select
              classNamePrefix="rs"
              isMulti
              options={propOptions}
              value={propriedadesSel}
              onChange={opts => setPropriedadesSel(opts as SelectOption[])}
              placeholder="Selecione as propriedades..."
              noOptionsMessage={() => 'Nenhuma propriedade encontrada'}
            />
          </div>
        </div>
      </form>
    </Modal>
  )
}

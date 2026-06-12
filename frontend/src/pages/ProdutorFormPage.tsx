import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AppHeader from '../components/AppHeader'
import CheckboxDropdown from '../components/CheckboxDropdown'
import SimpleDropdown from '../components/SimpleDropdown'
import { PessoaDTO } from '../types'
import {
  getPropriedades,
  getLaboratorios,
  getProdutorById,
  createProdutor,
  updateProdutor,
} from '../api/api'

interface FormState {
  nome: string
  dataInicial: string
  dataFinal: string
  observacoes: string
  laboratorioId: number | null
  propriedadeIds: number[]
}

const EMPTY: FormState = {
  nome: '', dataInicial: '', dataFinal: '',
  observacoes: '', laboratorioId: null, propriedadeIds: [],
}

const toDate = (iso: string | null) => iso ? iso.slice(0, 10) : ''
const toISO  = (d: string) => d ? `${d}T00:00:00` : null

function Field({ placeholder, value, onChange }: { placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <input
      className="field-input"
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  )
}

function isoToDisplay(iso: string) {
  if (!iso || iso.length < 10) return ''
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

function DateField({ placeholder, value, onChange }: { placeholder: string; value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false)
  const [text, setText] = useState(() => isoToDisplay(value))
  const dateRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!focused) setText(isoToDisplay(value))
  }, [value, focused])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 8)
    let masked = digits
    if (digits.length > 2) masked = digits.slice(0, 2) + '/' + digits.slice(2)
    if (digits.length > 4) masked = digits.slice(0, 2) + '/' + digits.slice(2, 4) + '/' + digits.slice(4)
    setText(masked)
    if (digits.length === 8) {
      onChange(`${digits.slice(4, 8)}-${digits.slice(2, 4)}-${digits.slice(0, 2)}`)
    } else {
      onChange('')
    }
  }

  const handleBlur = () => {
    setFocused(false)
    const digits = text.replace(/\D/g, '')
    if (digits.length > 0 && digits.length < 8) { setText(''); onChange('') }
  }

  const handlePickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const iso = e.target.value
    onChange(iso)
    setText(isoToDisplay(iso))
  }

  return (
    <div className="date-field">
      <input
        className="field-input"
        type="text"
        placeholder={focused ? 'dd/mm/aaaa' : placeholder}
        value={text}
        onFocus={() => setFocused(true)}
        onBlur={handleBlur}
        onChange={handleChange}
        maxLength={10}
      />
      <button
        type="button"
        className="date-cal-btn"
        tabIndex={-1}
        onClick={() => (dateRef.current as HTMLInputElement & { showPicker?: () => void })?.showPicker?.()}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      </button>
      <input
        ref={dateRef}
        type="date"
        value={value}
        style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: 0, height: 0, bottom: 0, left: 0 }}
        onChange={handlePickerChange}
      />
    </div>
  )
}

export default function ProdutorFormPage() {
  const navigate = useNavigate()
  const { id }   = useParams<{ id: string }>()
  const isEdit   = Boolean(id)

  const [form, setForm]       = useState<FormState>(EMPTY)
  const [propriedades, setPropriedades] = useState<PessoaDTO[]>([])
  const [laboratorios, setLaboratorios] = useState<PessoaDTO[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState<string | null>(null)

  useEffect(() => {
    Promise.all([getPropriedades(), getLaboratorios()]).then(([props, labs]) => {
      setPropriedades(props)
      setLaboratorios(labs)
    })
  }, [])

  useEffect(() => {
    if (!isEdit) return
    setLoading(true)
    getProdutorById(Number(id))
      .then(p => setForm({
        nome: p.nome,
        dataInicial: toDate(p.dataInicial),
        dataFinal: toDate(p.dataFinal),
        observacoes: p.observacoes ?? '',
        laboratorioId: p.laboratorio.id,
        propriedadeIds: p.propriedades.map(pr => pr.id),
      }))
      .catch(() => setError('Erro ao carregar produtor.'))
      .finally(() => setLoading(false))
  }, [id, isEdit])

  const set = (field: keyof FormState, value: unknown) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const validate = (): string | null => {
    if (!form.nome.trim())              return 'Nome é obrigatório.'
    if (form.laboratorioId === null)    return 'Laboratório é obrigatório.'
    if (form.propriedadeIds.length === 0) return 'Selecione ao menos uma Propriedade.'
    if (form.dataInicial && form.dataFinal && form.dataFinal < form.dataInicial)
      return 'Data Final não pode ser anterior à Data Inicial.'
    return null
  }

  const handleSave = async () => {
    const err = validate()
    if (err) { setError(err); return }
    setSaving(true)
    setError(null)
    try {
      const payload = {
        nome: form.nome.trim(),
        inscricaoFiscal: null as string | null,
        endereco: null as string | null,
        dataInicial: toISO(form.dataInicial),
        dataFinal: toISO(form.dataFinal),
        observacoes: form.observacoes.trim() || null,
        laboratorio: { id: form.laboratorioId! },
        propriedades: form.propriedadeIds.map(pid => ({ id: pid })),
      }
      if (isEdit) await updateProdutor(Number(id), payload)
      else        await createProdutor(payload)
      navigate('/produtores', {
        state: { toast: isEdit ? 'Cadastro atualizado com sucesso!' : 'Cadastro realizado com sucesso!' },
      })
    } catch {
      setError('Erro ao salvar. Verifique os dados e tente novamente.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return (
    <div className="app">
      <AppHeader />
      <div className="loading-center" style={{ marginTop: 80 }}><span className="spinner" /></div>
    </div>
  )

  return (
    <div className="app">
      <AppHeader />
      <div className="page-container">

        {/* Teal section bar */}
        <div className="sub-header">
          <div className="breadcrumb">
            <button className="breadcrumb-link" onClick={() => navigate('/produtores')}>
              ‹ Teste Front-End
            </button>
            <span className="breadcrumb-sep">&nbsp;/&nbsp;</span>
            <span className="breadcrumb-current">{isEdit ? 'Editar Cadastro' : 'Novo Cadastro'}</span>
          </div>
          <button
            className="btn"
            style={{ background: 'transparent', color: 'white', fontWeight: 700, letterSpacing: 1, fontSize: 13 }}
            onClick={handleSave}
            disabled={saving}
          >
            {saving && <span className="spinner" style={{ marginRight: 4, borderTopColor: 'white' }} />}
            SALVAR
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Form body */}
        <div className="form-body">

          {/* Row 1: Nome | Data Inicial | Data Final */}
          <div className="form-row form-row-dates">
            <Field
              placeholder="Nome *"
              value={form.nome}
              onChange={v => set('nome', v)}
            />
            <DateField
              placeholder="Data Inicial *"
              value={form.dataInicial}
              onChange={v => set('dataInicial', v)}
            />
            <DateField
              placeholder="Data Final *"
              value={form.dataFinal}
              onChange={v => set('dataFinal', v)}
            />
          </div>

          {/* Row 2: Propriedades | Laboratório */}
          <div className="form-row form-row-links">
            <CheckboxDropdown
              label="Propriedades"
              required
              options={propriedades}
              selected={form.propriedadeIds}
              onChange={ids => set('propriedadeIds', ids)}
            />
            <SimpleDropdown
              label="Laboratório"
              required
              options={laboratorios}
              selected={form.laboratorioId}
              onChange={lid => set('laboratorioId', lid)}
            />
          </div>

          {/* Row 3: Observações */}
          <div>
            <textarea
              className="field-input"
              placeholder="Observações"
              maxLength={100}
              value={form.observacoes}
              onChange={e => set('observacoes', e.target.value)}
            />
            <div className="field-hint">{form.observacoes.length}/100</div>
          </div>

        </div>
      </div>
    </div>
  )
}

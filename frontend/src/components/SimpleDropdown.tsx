import { useState, useRef, useEffect } from 'react'
import { PessoaDTO } from '../types'

interface Props {
  label: string
  required?: boolean
  options: PessoaDTO[]
  selected: number | null
  onChange: (id: number | null) => void
}

export default function SimpleDropdown({ label, required, options, selected, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const selectedOpt = options.find(o => o.id === selected) ?? null
  const triggerLabel = `${label}${required ? ' *' : ''}`

  const select = (id: number | null) => { onChange(id); setOpen(false) }

  return (
    <div className="dd-wrapper" ref={ref}>
      <div
        className="dd-trigger"
        tabIndex={0}
        onClick={() => setOpen(v => !v)}
        onKeyDown={e => e.key === 'Enter' && setOpen(v => !v)}
      >
        <span className={`dd-value${selectedOpt ? '' : ' ph'}`}>
          {selectedOpt ? selectedOpt.nome : triggerLabel}
        </span>
        <span className="dd-arrow">{open ? '▲' : '▼'}</span>
      </div>

      {open && (
        <div className="dd-menu">
          <div
            className={`dd-item${selected === null ? ' active' : ''}`}
            onClick={() => select(null)}
          >
            — Nenhum —
          </div>
          {options.map(opt => (
            <div
              key={opt.id}
              className={`dd-item${selected === opt.id ? ' active' : ''}`}
              onClick={() => select(opt.id)}
            >
              {opt.nome}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

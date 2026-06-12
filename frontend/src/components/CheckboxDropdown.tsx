import { useState, useRef, useEffect } from 'react'
import { PessoaDTO } from '../types'

interface Props {
  label: string
  required?: boolean
  options: PessoaDTO[]
  selected: number[]
  onChange: (ids: number[]) => void
}

export default function CheckboxDropdown({ label, required, options, selected, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const allSelected = selected.length === options.length && options.length > 0

  const toggleAll = () => onChange(allSelected ? [] : options.map(o => o.id))
  const toggle = (id: number) =>
    onChange(selected.includes(id) ? selected.filter(i => i !== id) : [...selected, id])

  const displayValue = selected.length === 0
    ? null
    : selected.length === options.length
      ? 'Todos'
      : options.filter(o => selected.includes(o.id)).map(o => o.nome).join(', ')

  const triggerLabel = `${label}${required ? ' *' : ''}`

  return (
    <div className="dd-wrapper" ref={ref}>
      <div
        className="dd-trigger"
        tabIndex={0}
        onClick={() => setOpen(v => !v)}
        onKeyDown={e => e.key === 'Enter' && setOpen(v => !v)}
      >
        <span className={`dd-value${displayValue ? '' : ' ph'}`}>
          {displayValue ?? triggerLabel}
        </span>
        <span className="dd-arrow">{open ? '▲' : '▼'}</span>
      </div>

      {open && (
        <div className="dd-menu">
          <label className="dd-item">
            <input type="checkbox" checked={allSelected} onChange={toggleAll} />
            Todos
          </label>
          {options.map(opt => (
            <label key={opt.id} className="dd-item">
              <input
                type="checkbox"
                checked={selected.includes(opt.id)}
                onChange={() => toggle(opt.id)}
              />
              {opt.nome}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

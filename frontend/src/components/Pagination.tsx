interface Props {
  total: number
  page: number
  perPage: number
  onPage: (p: number) => void
  onPerPage: (n: number) => void
}

export default function Pagination({ total, page, perPage, onPage, onPerPage }: Props) {
  const pages = Math.ceil(total / perPage) || 1
  const start = total === 0 ? 0 : (page - 1) * perPage + 1
  const end = Math.min(page * perPage, total)

  return (
    <div className="pagination">
      <label>Registros por página</label>
      <select value={perPage} onChange={e => { onPerPage(Number(e.target.value)); onPage(1) }}>
        {[5, 10, 20, 50].map(n => <option key={n} value={n}>{n}</option>)}
      </select>
      <span style={{ margin: '0 8px', color: 'var(--border)' }}>|</span>
      <span className="pag-info">{start}–{end} de {total}</span>
      <button className="pag-btn" onClick={() => onPage(1)} disabled={page === 1}>⊲</button>
      <button className="pag-btn" onClick={() => onPage(page - 1)} disabled={page === 1}>‹</button>
      <button className="pag-btn" onClick={() => onPage(page + 1)} disabled={page >= pages}>›</button>
      <button className="pag-btn" onClick={() => onPage(pages)} disabled={page >= pages}>⊳</button>
    </div>
  )
}

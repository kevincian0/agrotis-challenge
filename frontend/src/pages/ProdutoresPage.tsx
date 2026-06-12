import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import AppHeader from '../components/AppHeader'
import Pagination from '../components/Pagination'
import { ProdutorResponse } from '../types'
import { getProdutores, deleteProdutor } from '../api/api'

const formatDate = (iso: string | null): string => {
  if (!iso) return '—'
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${y}`
}

type PopupData = { type: 'obs'; text: string } | { type: 'props'; names: string[] }
type PopupState = { data: PopupData; x: number; y: number } | null

export default function ProdutoresPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [produtores, setProdutores] = useState<ProdutorResponse[]>([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState<string | null>(null)
  const [search, setSearch]     = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [page, setPage]         = useState(1)
  const [perPage, setPerPage]   = useState(10)
  const [popup, setPopup]       = useState<PopupState>(null)
  const [menu, setMenu]         = useState<{ id: number; x: number; y: number } | null>(null)
  const [confirm, setConfirm]   = useState<ProdutorResponse | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [toast, setToast]       = useState<string | null>(null)

  const load = () => {
    setLoading(true)
    getProdutores()
      .then(setProdutores)
      .catch(() => setError('Erro ao carregar produtores.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  useEffect(() => {
    const msg = (location.state as { toast?: string } | null)?.toast
    if (!msg) return
    setToast(msg)
    window.history.replaceState({}, '')
    const t = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(t)
  }, [location.state])

  const hasData = produtores.length > 0

  const filtered = produtores.filter(p => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return String(p.id).includes(q) || p.nome.toLowerCase().includes(q)
  })

  const totalPages = Math.ceil(filtered.length / perPage) || 1
  const safePage = Math.min(page, totalPages)
  const rows = filtered.slice((safePage - 1) * perPage, safePage * perPage)

  const showPopup = (e: React.MouseEvent, data: PopupData) => {
    e.stopPropagation()
    const rect = (e.target as HTMLElement).getBoundingClientRect()
    setPopup({ data, x: rect.left, y: rect.bottom + 6 })
    setMenu(null)
  }

  const showMenu = (e: React.MouseEvent, id: number) => {
    e.stopPropagation()
    const rect = (e.target as HTMLElement).getBoundingClientRect()
    setMenu({ id, x: rect.right, y: rect.bottom + 4 })
    setPopup(null)
  }

  const handleDeleteConfirm = async () => {
    if (!confirm) return
    setDeleting(true)
    try {
      await deleteProdutor(confirm.id)
      setConfirm(null)
      load()
      setToast('Cadastro excluído com sucesso!')
      setTimeout(() => setToast(null), 4000)
    } catch {
      setError('Erro ao excluir produtor.')
    } finally {
      setDeleting(false)
    }
  }

  const toggleSearch = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (searchOpen) { setSearch(''); setPage(1) }
    setSearchOpen(v => !v)
  }

  return (
    <div className="app" onClick={() => { setPopup(null); setMenu(null) }}>
      <AppHeader />
      <div className="page-container">

        {/* Teal section bar */}
        <div className="sub-header">
          <div className="breadcrumb">
            <span style={{ fontSize: 17, marginRight: 4, opacity: 0.75 }}>‹</span>
            <span className="breadcrumb-current" style={{ fontWeight: 400 }}>Teste Front-End</span>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Toolbar — toggles between normal and search mode */}
        <div className="list-toolbar">
          {searchOpen ? (
            /* Search mode: input replaces Registros + ADICIONAR */
            <>
              <div className="search-bar" style={{ flex: 1, border: 'none', padding: '0', margin: '0' }}>
                <span className="search-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="16.5" y1="16.5" x2="22" y2="22" />
                  </svg>
                </span>
                <input
                  className="search-input"
                  placeholder="Pesquisar por Código ou Nome..."
                  value={search}
                  autoFocus
                  onChange={e => { setSearch(e.target.value); setPage(1) }}
                />
              </div>
              <button className="btn-icon" title="Fechar pesquisa" onClick={toggleSearch}>
                ✕
              </button>
            </>
          ) : (
            /* Normal mode */
            <>
              <div className="list-toolbar-left">
                <span className="record-count">Registros ({hasData ? filtered.length : 0})</span>
                <button className="add-btn" onClick={() => navigate('/produtores/novo')}>
                  + ADICIONAR
                </button>
              </div>
              {hasData && (
                <button className="btn-icon" title="Pesquisar" onClick={toggleSearch}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="16.5" y1="16.5" x2="22" y2="22" />
                  </svg>
                </button>
              )}
            </>
          )}
        </div>

        {/* Content */}
        {loading ? (
          <div className="loading-center"><span className="spinner" /></div>
        ) : !hasData ? (
          /* Empty state — no data at all */
          <div className="empty-state" style={{ padding: '32px 16px' }}>
            ⚠&nbsp; Nenhum cadastro encontrado.
          </div>
        ) : (
          /* Table — only when there is data */
          <>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Nome</th>
                    <th>Data Inicial</th>
                    <th>Data Final</th>
                    <th>Propriedade(s)</th>
                    <th>Laboratório</th>
                    <th style={{ textAlign: 'center' }}>Obs.</th>
                    <th style={{ width: 32 }}></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={8}>
                        <div className="empty-state">Nenhum resultado encontrado.</div>
                      </td>
                    </tr>
                  ) : rows.map(p => (
                    <tr key={p.id}>
                      <td><span className="cell-id">{p.id}</span></td>
                      <td>{p.nome}</td>
                      <td>{formatDate(p.dataInicial)}</td>
                      <td>{formatDate(p.dataFinal)}</td>
                      <td>
                        {p.propriedades.length === 0 ? (
                          <span style={{ color: 'var(--text-hint)' }}>—</span>
                        ) : (
                          <button
                            className="cell-link"
                            onClick={e => showPopup(e, { type: 'props', names: p.propriedades.map(pr => pr.nome) })}
                          >
                            {p.propriedades.length === 1
                              ? p.propriedades[0].nome
                              : `(${p.propriedades.length}) propriedades`}
                          </button>
                        )}
                      </td>
                      <td>{p.laboratorio.nome}</td>
                      <td style={{ textAlign: 'center' }}>
                        {p.observacoes ? (
                          <span
                            className="obs-icon"
                            title="Ver observações"
                            onClick={e => showPopup(e, { type: 'obs', text: p.observacoes! })}
                          >
                            📄
                          </span>
                        ) : (
                          <span style={{ color: 'var(--text-hint)', fontSize: 12 }}>—</span>
                        )}
                      </td>
                      <td>
                        <button className="dots-btn" onClick={e => showMenu(e, p.id)} title="Ações">⋮</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filtered.length > 0 && (
              <Pagination
                total={filtered.length}
                page={safePage}
                perPage={perPage}
                onPage={setPage}
                onPerPage={setPerPage}
              />
            )}
          </>
        )}
      </div>

      {/* Obs / Properties popup */}
      {popup && (
        <>
          <div
            style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(0,0,0,.45)' }}
            onClick={() => setPopup(null)}
          />
          <div
            className="popup"
            style={{ left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 340 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="popup-title">
              {popup.data.type === 'obs'
                ? 'Observações'
                : `Propriedades (${popup.data.names.length})`}
            </div>
            <div className={popup.data.type === 'props' ? 'popup-body-list' : 'popup-body'}>
              {popup.data.type === 'obs'
                ? <p>{popup.data.text}</p>
                : popup.data.names.map((n, i) => (
                    <div key={i} className="popup-list-item">{n}</div>
                  ))
              }
            </div>
            <div className="popup-footer">
              <button className="popup-close" onClick={() => setPopup(null)}>FECHAR</button>
            </div>
          </div>
        </>
      )}

      {/* Three-dots context menu */}
      {menu && (
        <>
          <div style={{ position: 'fixed', inset: 0, zIndex: 199 }} onClick={() => setMenu(null)} />
          <div
            className="menu-popup"
            style={{ position: 'fixed', left: menu.x - 130, top: menu.y }}
            onClick={e => e.stopPropagation()}
          >
            <div className="menu-item" onClick={() => { navigate(`/produtores/${menu.id}/editar`); setMenu(null) }}>
              Editar
            </div>
            <div
              className="menu-item"
              style={{ color: 'var(--danger)' }}
              onClick={() => { setConfirm(produtores.find(x => x.id === menu.id) ?? null); setMenu(null) }}
            >
              Excluir
            </div>
          </div>
        </>
      )}

      {/* Success toast */}
      {toast && (
        <div className="toast">
          <span className="toast-check">✓</span>
          {toast}
          <button className="toast-close" onClick={() => setToast(null)}>×</button>
        </div>
      )}

      {/* Delete confirmation */}
      {confirm && (
        <div className="confirm-overlay" onClick={() => !deleting && setConfirm(null)}>
          <div className="confirm-dialog" onClick={e => e.stopPropagation()}>
            <p className="confirm-title">Excluir produtor</p>
            <p className="confirm-text">
              Tem certeza que deseja excluir <strong>{confirm.nome}</strong>? Esta ação não pode ser desfeita.
            </p>
            <div className="confirm-actions">
              <button className="btn btn-secondary" onClick={() => setConfirm(null)} disabled={deleting}>Cancelar</button>
              <button className="btn btn-danger" onClick={handleDeleteConfirm} disabled={deleting}>
                {deleting && <span className="spinner" style={{ marginRight: 6 }} />}
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

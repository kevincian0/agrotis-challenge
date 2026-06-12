import { useState } from 'react'
import { deleteProdutor } from '../api/api'
import type { ProdutorResponse } from '../types'

interface Props {
  produtores: ProdutorResponse[]
  onEdit: (p: ProdutorResponse) => void
  onDeleted: () => void
}

function formatDate(iso: string | null): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  })
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

export default function ProdutoresGrid({ produtores, onEdit, onDeleted }: Props) {
  const [deleteTarget, setDeleteTarget] = useState<ProdutorResponse | null>(null)
  const [deleting, setDeleting] = useState(false)

  async function confirmDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteProdutor(deleteTarget.id)
      onDeleted()
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }

  if (produtores.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🌾</div>
        <div className="empty-state-text">Nenhum produtor cadastrado</div>
        <div className="empty-state-sub">Clique em "Novo Produtor" para começar</div>
      </div>
    )
  }

  return (
    <>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Nome</th>
              <th>Inscrição Fiscal</th>
              <th>Laboratório</th>
              <th>Propriedades</th>
              <th>Data Inicial</th>
              <th>Data Final</th>
              <th>Comissão</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {produtores.map(p => (
              <tr key={p.id}>
                <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{p.id}</td>
                <td>
                  <strong>{p.nome}</strong>
                  {p.observacoes && (
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {p.observacoes}
                    </div>
                  )}
                </td>
                <td style={{ fontFamily: 'monospace', fontSize: 13 }}>{p.inscricaoFiscal}</td>
                <td>
                  <span className="badge badge-green">{p.laboratorio.nome}</span>
                </td>
                <td>
                  <div className="tags">
                    {p.propriedades.length === 0
                      ? <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>—</span>
                      : p.propriedades.map(prop => (
                        <span key={prop.id} className="badge badge-blue">{prop.nome}</span>
                      ))
                    }
                  </div>
                </td>
                <td>{formatDate(p.dataInicial)}</td>
                <td>{formatDate(p.dataFinal)}</td>
                <td><span className="currency">{formatCurrency(p.valorPagamento)}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button
                      className="btn-icon"
                      title="Editar"
                      onClick={() => onEdit(p)}
                      aria-label="Editar produtor"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-icon danger"
                      title="Excluir"
                      onClick={() => setDeleteTarget(p)}
                      aria-label="Excluir produtor"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deleteTarget && (
        <div className="confirm-overlay">
          <div className="confirm-dialog">
            <div className="confirm-icon">⚠️</div>
            <div className="confirm-title">Excluir Produtor?</div>
            <div className="confirm-text">
              Tem certeza que deseja excluir <strong>{deleteTarget.nome}</strong>?
              Esta ação não pode ser desfeita.
            </div>
            <div className="confirm-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                Cancelar
              </button>
              <button
                className="btn btn-danger"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? <span className="spinner" /> : null}
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

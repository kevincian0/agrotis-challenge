import { useState } from 'react'
import { getAgrupamento } from '../api/api'
import type { LaboratorioAgrupamento, AgrupamentoFiltros } from '../types'

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

export default function LaboratorioIndicadores() {
  const [filtros, setFiltros] = useState<Partial<AgrupamentoFiltros>>({ minProdutores: 0 })
  const [resultados, setResultados] = useState<LaboratorioAgrupamento[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const update = (key: keyof AgrupamentoFiltros, value: string | number) =>
    setFiltros(prev => ({ ...prev, [key]: value }))

  const consultar = async () => {
    setLoading(true)
    setError(null)
    try {
      setResultados(await getAgrupamento(filtros))
    } catch {
      setError('Erro ao consultar indicadores.')
    } finally {
      setLoading(false)
    }
  }

  const limpar = () => { setFiltros({ minProdutores: 0 }); setResultados(null); setError(null) }

  const totalPessoas   = resultados?.reduce((a, r) => a + r.quantidadePessoas, 0) ?? 0
  const totalPagamento = resultados?.reduce((a, r) => a + r.valorPagamento, 0) ?? 0

  return (
    <div>
      {/* Filters */}
      <div className="ind-filters">
        <div className="ind-filters-grid">
          <div className="field">
            <label className="field-label">Data Inicial — De</label>
            <input className="field-input" type="date"
              value={filtros.dataInicialStart ?? ''}
              onChange={e => update('dataInicialStart', e.target.value)} />
          </div>
          <div className="field">
            <label className="field-label">Data Inicial — Até</label>
            <input className="field-input" type="date"
              value={filtros.dataInicialEnd ?? ''}
              onChange={e => update('dataInicialEnd', e.target.value)} />
          </div>
          <div className="field">
            <label className="field-label">Data Final — De</label>
            <input className="field-input" type="date"
              value={filtros.dataFinalStart ?? ''}
              onChange={e => update('dataFinalStart', e.target.value)} />
          </div>
          <div className="field">
            <label className="field-label">Data Final — Até</label>
            <input className="field-input" type="date"
              value={filtros.dataFinalEnd ?? ''}
              onChange={e => update('dataFinalEnd', e.target.value)} />
          </div>
          <div className="field">
            <label className="field-label">Observações (contém)</label>
            <input className="field-input" type="text" placeholder="Buscar em observações..."
              value={filtros.observacoes ?? ''}
              onChange={e => update('observacoes', e.target.value)} />
          </div>
          <div className="field">
            <label className="field-label">Mín. Produtores Vinculados</label>
            <input className="field-input" type="number" min={0}
              value={filtros.minProdutores ?? 0}
              onChange={e => update('minProdutores', Number(e.target.value))} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-primary" onClick={consultar} disabled={loading}>
            {loading ? <span className="spinner" style={{ marginRight: 4 }} /> : null}
            Consultar
          </button>
          <button className="btn btn-secondary" onClick={limpar} disabled={loading}>Limpar</button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {resultados !== null && (
        <>
          {resultados.length > 0 && (
            <div className="ind-stats">
              <div className="stat-card">
                <div className="stat-label">Laboratórios encontrados</div>
                <div className="stat-value">{resultados.length}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Total de Pessoas</div>
                <div className="stat-value">{totalPessoas}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Total Pagamentos</div>
                <div className="stat-value" style={{ fontSize: 16 }}>{formatCurrency(totalPagamento)}</div>
              </div>
            </div>
          )}

          {resultados.length === 0 ? (
            <div className="empty-state">🔬 Nenhum laboratório encontrado com os filtros aplicados.</div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Nome do Laboratório</th>
                    <th>Qtd. Pessoas</th>
                    <th>Valor de Pagamento</th>
                  </tr>
                </thead>
                <tbody>
                  {resultados.map(lab => (
                    <tr key={lab.id}>
                      <td><span className="cell-id">{lab.id}</span></td>
                      <td><strong>{lab.nome}</strong></td>
                      <td>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          width: 28, height: 28, borderRadius: '50%',
                          background: 'var(--primary-bg)', color: 'var(--primary-dark)',
                          fontWeight: 700, fontSize: 13,
                        }}>
                          {lab.quantidadePessoas}
                        </span>
                      </td>
                      <td><span className="currency">{formatCurrency(lab.valorPagamento)}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  )
}

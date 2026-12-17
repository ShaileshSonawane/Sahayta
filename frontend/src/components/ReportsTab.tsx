import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { ExchangeSummary } from '../types/api';

interface Props {
  refreshKey: number;
}

export function ReportsTab({ refreshKey }: Props) {
  const [rows, setRows] = useState<ExchangeSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .getSummary()
      .then((data) => {
        if (!cancelled) setRows(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load summary');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  return (
    <div className="card">
      <h2>Given vs Taken Summary Report</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {loading && <p className="muted">Loading summary...</p>}
      {!loading && rows.length === 0 && (
        <p className="muted">No exchange records yet. Log a visit to see totals.</p>
      )}
      {rows.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Direction</th>
              <th>Category</th>
              <th>Total Quantity</th>
              <th>Unit</th>
              <th>Entries</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx}>
                <td>
                  <span
                    className={`badge ${
                      r.direction === 'GIVEN' ? 'badge-given' : 'badge-taken'
                    }`}
                  >
                    {r.direction}
                  </span>
                </td>
                <td>{r.category}</td>
                <td>
                  <strong>{r.totalQuantity}</strong>
                </td>
                <td>{r.unit}</td>
                <td>{r.itemCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

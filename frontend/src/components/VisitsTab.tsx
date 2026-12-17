import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { Beneficiary, Visit, Worker } from '../types/api';

interface Props {
  workers: Worker[];
  beneficiaries: Beneficiary[];
  refreshKey: number;
  initialBeneficiaryId?: number;
}

export function VisitsTab({ workers, beneficiaries, refreshKey, initialBeneficiaryId }: Props) {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [workerFilter, setWorkerFilter] = useState<string>('');
  const [beneficiaryFilter, setBeneficiaryFilter] = useState<string>(
    initialBeneficiaryId ? String(initialBeneficiaryId) : ''
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialBeneficiaryId !== undefined) {
      setBeneficiaryFilter(String(initialBeneficiaryId));
    }
  }, [initialBeneficiaryId]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .listVisits({
        workerId: workerFilter ? Number(workerFilter) : undefined,
        beneficiaryId: beneficiaryFilter ? Number(beneficiaryFilter) : undefined,
      })
      .then((data) => {
        if (!cancelled) setVisits(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load visits');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [workerFilter, beneficiaryFilter, refreshKey]);

  return (
    <div className="card">
      <h2>Visit History</h2>

      <div className="grid-2" style={{ marginBottom: 14 }}>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>Filter by Worker</label>
          <select value={workerFilter} onChange={(e) => setWorkerFilter(e.target.value)}>
            <option value="">All workers</option>
            {workers.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field" style={{ marginBottom: 0 }}>
          <label>Filter by Beneficiary</label>
          <select value={beneficiaryFilter} onChange={(e) => setBeneficiaryFilter(e.target.value)}>
            <option value="">All beneficiaries</option>
            {beneficiaries.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {loading && <p className="muted">Loading visits...</p>}
      {!loading && visits.length === 0 && (
        <p className="muted">No visits found for the selected filters.</p>
      )}

      {visits.map((visit) => {
        const given = visit.exchanges.filter((e) => e.direction === 'GIVEN');
        const taken = visit.exchanges.filter((e) => e.direction === 'TAKEN');
        return (
          <div className="list-item" key={visit.id}>
            <div className="list-item-header">
              <div>
                <strong>{visit.beneficiaryName}</strong>{' '}
                <span className="muted">visited by {visit.workerName}</span>
              </div>
              <span className="muted">{new Date(visit.visitDate).toLocaleString()}</span>
            </div>

            {visit.purpose && (
              <div style={{ fontSize: '0.9rem', marginBottom: 6 }}>
                <strong>Purpose:</strong> {visit.purpose}
                {visit.locationText ? ` • ${visit.locationText}` : ''}
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
              {given.map((item, i) => (
                <span key={`g-${i}`} className="badge badge-given">
                  GIVEN: {item.itemName} ({item.quantity} {item.unit})
                </span>
              ))}
              {taken.map((item, i) => (
                <span key={`t-${i}`} className="badge badge-taken">
                  TAKEN: {item.itemName} ({item.quantity} {item.unit})
                </span>
              ))}
            </div>

            {visit.remarks && (
              <p className="muted" style={{ margin: '8px 0 0' }}>
                Remarks: {visit.remarks}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

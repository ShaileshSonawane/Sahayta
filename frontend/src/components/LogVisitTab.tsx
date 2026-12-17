import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { api } from '../api/client';
import type {
  Beneficiary,
  ExchangeCategory,
  ExchangeDirection,
  ExchangeItem,
  Worker,
} from '../types/api';

const CATEGORIES: ExchangeCategory[] = [
  'CASH',
  'FOOD',
  'MEDICINE',
  'DOCUMENT',
  'EQUIPMENT',
  'OTHER',
];

interface Props {
  workers: Worker[];
  beneficiaries: Beneficiary[];
  onVisitLogged: () => void;
  onGoToSetup: (tab: 'workers' | 'beneficiaries') => void;
}

const emptyRow = (direction: ExchangeDirection): ExchangeItem => ({
  direction,
  category: 'FOOD',
  itemName: '',
  quantity: 1,
  unit: 'kg',
  notes: '',
});

export function LogVisitTab({ workers, beneficiaries, onVisitLogged, onGoToSetup }: Props) {
  const [workerId, setWorkerId] = useState<string>(workers[0]?.id ? String(workers[0].id) : '');
  const [beneficiaryId, setBeneficiaryId] = useState<string>(
    beneficiaries[0]?.id ? String(beneficiaries[0].id) : ''
  );
  const [purpose, setPurpose] = useState('');
  const [locationText, setLocationText] = useState('');
  const [remarks, setRemarks] = useState('');
  const [givenItems, setGivenItems] = useState<ExchangeItem[]>([emptyRow('GIVEN')]);
  const [takenItems, setTakenItems] = useState<ExchangeItem[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const updateRow = (
    setter: React.Dispatch<React.SetStateAction<ExchangeItem[]>>,
    index: number,
    patch: Partial<ExchangeItem>
  ) => {
    setter((prev) => prev.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  };

  const removeRow = (
    setter: React.Dispatch<React.SetStateAction<ExchangeItem[]>>,
    index: number
  ) => {
    setter((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!workerId || !beneficiaryId) {
      setError('Please select both an NGO worker and a beneficiary.');
      return;
    }

    const exchanges = [...givenItems, ...takenItems].filter(
      (item) => item.itemName.trim().length > 0
    );

    if (exchanges.length === 0) {
      setError('Add at least one Given or Taken item with a name.');
      return;
    }

    setSubmitting(true);
    try {
      await api.logVisit({
        workerId: Number(workerId),
        beneficiaryId: Number(beneficiaryId),
        purpose: purpose.trim() || undefined,
        locationText: locationText.trim() || undefined,
        remarks: remarks.trim() || undefined,
        exchanges,
      });
      setSuccess('Visit logged successfully!');
      setPurpose('');
      setLocationText('');
      setRemarks('');
      setGivenItems([emptyRow('GIVEN')]);
      setTakenItems([]);
      onVisitLogged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to log visit');
    } finally {
      setSubmitting(false);
    }
  };

  if (workers.length === 0 || beneficiaries.length === 0) {
    return (
      <div className="card">
        <h2>Log a Beneficiary Visit</h2>
        <p className="muted">
          Before logging a visit, make sure you have at least one NGO Worker and one Beneficiary.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
          {workers.length === 0 && (
            <button className="btn btn-primary" onClick={() => onGoToSetup('workers')}>
              + Add NGO Worker
            </button>
          )}
          {beneficiaries.length === 0 && (
            <button className="btn btn-primary" onClick={() => onGoToSetup('beneficiaries')}>
              + Add Beneficiary
            </button>
          )}
        </div>
      </div>
    );
  }

  const renderExchangeRows = (
    items: ExchangeItem[],
    setter: React.Dispatch<React.SetStateAction<ExchangeItem[]>>
  ) =>
    items.map((item, idx) => (
      <div className="exchange-row" key={idx}>
        <select
          value={item.category}
          onChange={(e) => updateRow(setter, idx, { category: e.target.value as ExchangeCategory })}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Item name (e.g. Ration Kit)"
          value={item.itemName}
          onChange={(e) => updateRow(setter, idx, { itemName: e.target.value })}
          required
        />
        <input
          type="number"
          step="0.01"
          min="0.01"
          placeholder="Qty"
          value={item.quantity}
          onChange={(e) => updateRow(setter, idx, { quantity: Number(e.target.value) })}
          required
        />
        <input
          type="text"
          placeholder="Unit (kg, INR)"
          value={item.unit}
          onChange={(e) => updateRow(setter, idx, { unit: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Notes (optional)"
          value={item.notes ?? ''}
          onChange={(e) => updateRow(setter, idx, { notes: e.target.value })}
        />
        <button
          type="button"
          className="btn btn-danger-ghost"
          onClick={() => removeRow(setter, idx)}
          title="Remove row"
        >
          <Trash2 size={16} />
        </button>
      </div>
    ));

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Log a Beneficiary Visit</h2>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="grid-2">
        <div className="field">
          <label>NGO Worker *</label>
          <select value={workerId} onChange={(e) => setWorkerId(e.target.value)} required>
            <option value="">Select worker...</option>
            {workers.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} ({w.role})
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Beneficiary *</label>
          <select value={beneficiaryId} onChange={(e) => setBeneficiaryId(e.target.value)} required>
            <option value="">Select beneficiary...</option>
            {beneficiaries.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} {b.villageOrArea ? `— ${b.villageOrArea}` : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid-2">
        <div className="field">
          <label>Visit Purpose</label>
          <input
            type="text"
            placeholder="e.g. Monthly ration & follow-up"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          />
        </div>
        <div className="field">
          <label>Location / Village</label>
          <input
            type="text"
            placeholder="e.g. Ward 4, Rampur"
            value={locationText}
            onChange={(e) => setLocationText(e.target.value)}
          />
        </div>
      </div>

      <div className="exchange-section given">
        <div className="exchange-header">
          <h3>What We Gave (Outgoing Aid)</h3>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setGivenItems((prev) => [...prev, emptyRow('GIVEN')])}
          >
            <Plus size={15} /> Add Given Item
          </button>
        </div>
        {givenItems.length === 0 ? (
          <p className="muted" style={{ margin: 0 }}>
            No given items added.
          </p>
        ) : (
          renderExchangeRows(givenItems, setGivenItems)
        )}
      </div>

      <div className="exchange-section taken">
        <div className="exchange-header">
          <h3>What We Took / Collected (Incoming)</h3>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setTakenItems((prev) => [...prev, emptyRow('TAKEN')])}
          >
            <Plus size={15} /> Add Taken Item
          </button>
        </div>
        {takenItems.length === 0 ? (
          <p className="muted" style={{ margin: 0 }}>
            No taken items added (optional).
          </p>
        ) : (
          renderExchangeRows(takenItems, setTakenItems)
        )}
      </div>

      <div className="field">
        <label>Remarks</label>
        <textarea
          rows={2}
          placeholder="Any observations from the visit..."
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Saving Visit...' : 'Save Visit'}
      </button>
    </form>
  );
}

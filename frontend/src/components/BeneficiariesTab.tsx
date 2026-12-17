import { useState } from 'react';
import { api } from '../api/client';
import type { Beneficiary } from '../types/api';

interface Props {
  beneficiaries: Beneficiary[];
  onRefresh: () => void;
  onViewVisits: (beneficiaryId: number) => void;
}

export function BeneficiariesTab({ beneficiaries, onRefresh, onViewVisits }: Props) {
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [villageOrArea, setVillageOrArea] = useState('');
  const [address, setAddress] = useState('');
  const [householdSize, setHouseholdSize] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filtered = beneficiaries.filter((b) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      b.name.toLowerCase().includes(q) ||
      (b.phone ?? '').toLowerCase().includes(q) ||
      (b.villageOrArea ?? '').toLowerCase().includes(q)
    );
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await api.createBeneficiary({
        name,
        phone: phone || undefined,
        villageOrArea: villageOrArea || undefined,
        address: address || undefined,
        householdSize: householdSize ? Number(householdSize) : undefined,
        notes: notes || undefined,
      });
      setName('');
      setPhone('');
      setVillageOrArea('');
      setAddress('');
      setHouseholdSize('');
      setNotes('');
      onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create beneficiary');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <form className="card" onSubmit={handleCreate}>
        <h2>Add Beneficiary</h2>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="grid-2">
          <div className="field">
            <label>Full Name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="field">
            <label>Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="field">
            <label>Village / Area</label>
            <input value={villageOrArea} onChange={(e) => setVillageOrArea(e.target.value)} />
          </div>
          <div className="field">
            <label>Household Size</label>
            <input
              type="number"
              min="1"
              value={householdSize}
              onChange={(e) => setHouseholdSize(e.target.value)}
            />
          </div>
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Address</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="field">
            <label>Notes</label>
            <input value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
        </div>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Adding...' : '+ Add Beneficiary'}
        </button>
      </form>

      <div className="card">
        <div className="list-item-header" style={{ alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>Beneficiaries ({filtered.length})</h2>
          <input
            type="search"
            placeholder="Search name, phone, or area..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              border: '1px solid var(--border)',
              minWidth: 240,
            }}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="muted">No beneficiaries found.</p>
        ) : (
          filtered.map((b) => (
            <div className="list-item" key={b.id}>
              <div className="list-item-header">
                <div>
                  <strong>{b.name}</strong>
                  {b.villageOrArea && <span className="muted"> • {b.villageOrArea}</span>}
                  {b.phone && <span className="muted"> • {b.phone}</span>}
                </div>
                <button className="btn btn-outline" onClick={() => onViewVisits(b.id)}>
                  View Visits
                </button>
              </div>
              {b.address && <div className="muted">{b.address}</div>}
              {b.notes && <div className="muted">Notes: {b.notes}</div>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

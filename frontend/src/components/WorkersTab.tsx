import { useState } from 'react';
import { api } from '../api/client';
import type { Role, Worker } from '../types/api';

interface Props {
  workers: Worker[];
  onRefresh: () => void;
}

export function WorkersTab({ workers, onRefresh }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<Role>('FIELD_WORKER');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await api.createWorker({
        name,
        email,
        phone: phone || undefined,
        role,
      });
      setName('');
      setEmail('');
      setPhone('');
      setRole('FIELD_WORKER');
      onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create worker');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <form className="card" onSubmit={handleCreate}>
        <h2>Add NGO Worker</h2>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="grid-2">
          <div className="field">
            <label>Full Name *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="field">
            <label>Email *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="field">
            <label>Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="field">
            <label>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
              <option value="FIELD_WORKER">FIELD_WORKER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Adding...' : '+ Add Worker'}
        </button>
      </form>

      <div className="card">
        <h2>NGO Workers ({workers.length})</h2>
        {workers.length === 0 ? (
          <p className="muted">No workers added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {workers.map((w) => (
                <tr key={w.id}>
                  <td>
                    <strong>{w.name}</strong>
                  </td>
                  <td>{w.email}</td>
                  <td>{w.phone ?? '—'}</td>
                  <td>{w.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

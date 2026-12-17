import { useCallback, useEffect, useState } from 'react';
import { BarChart3, ClipboardList, PlusCircle, UserCheck, Users } from 'lucide-react';
import { api } from './api/client';
import type { Beneficiary, Worker } from './types/api';
import { LogVisitTab } from './components/LogVisitTab';
import { VisitsTab } from './components/VisitsTab';
import { BeneficiariesTab } from './components/BeneficiariesTab';
import { WorkersTab } from './components/WorkersTab';
import { ReportsTab } from './components/ReportsTab';

type Tab = 'log' | 'visits' | 'beneficiaries' | 'workers' | 'reports';

export function App() {
  const [tab, setTab] = useState<Tab>('log');
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedBeneficiaryId, setSelectedBeneficiaryId] = useState<number | undefined>();
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadMasterData = useCallback(async () => {
    setLoadError(null);
    try {
      const [w, b] = await Promise.all([api.listWorkers(), api.listBeneficiaries()]);
      setWorkers(w);
      setBeneficiaries(b);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? `Cannot reach backend API: ${err.message}`
          : 'Cannot reach backend API'
      );
    }
  }, []);

  useEffect(() => {
    loadMasterData();
  }, [loadMasterData]);

  const handleRefreshAll = () => {
    loadMasterData();
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <h1>Sahayta</h1>
          <p>NGO Beneficiary Visit &amp; Aid Exchange Tracker</p>
        </div>

        <nav className="nav-tabs">
          <button
            className={`nav-tab ${tab === 'log' ? 'active' : ''}`}
            onClick={() => setTab('log')}
          >
            <PlusCircle size={16} /> Log Visit
          </button>
          <button
            className={`nav-tab ${tab === 'visits' ? 'active' : ''}`}
            onClick={() => {
              setSelectedBeneficiaryId(undefined);
              setTab('visits');
            }}
          >
            <ClipboardList size={16} /> Visits
          </button>
          <button
            className={`nav-tab ${tab === 'beneficiaries' ? 'active' : ''}`}
            onClick={() => setTab('beneficiaries')}
          >
            <Users size={16} /> Beneficiaries
          </button>
          <button
            className={`nav-tab ${tab === 'workers' ? 'active' : ''}`}
            onClick={() => setTab('workers')}
          >
            <UserCheck size={16} /> Workers
          </button>
          <button
            className={`nav-tab ${tab === 'reports' ? 'active' : ''}`}
            onClick={() => setTab('reports')}
          >
            <BarChart3 size={16} /> Reports
          </button>
        </nav>
      </header>

      {loadError && <div className="alert alert-error">{loadError}</div>}

      {tab === 'log' && (
        <LogVisitTab
          workers={workers}
          beneficiaries={beneficiaries}
          onVisitLogged={handleRefreshAll}
          onGoToSetup={(target) => setTab(target)}
        />
      )}

      {tab === 'visits' && (
        <VisitsTab
          workers={workers}
          beneficiaries={beneficiaries}
          refreshKey={refreshKey}
          initialBeneficiaryId={selectedBeneficiaryId}
        />
      )}

      {tab === 'beneficiaries' && (
        <BeneficiariesTab
          beneficiaries={beneficiaries}
          onRefresh={loadMasterData}
          onViewVisits={(id) => {
            setSelectedBeneficiaryId(id);
            setTab('visits');
          }}
        />
      )}

      {tab === 'workers' && <WorkersTab workers={workers} onRefresh={loadMasterData} />}

      {tab === 'reports' && <ReportsTab refreshKey={refreshKey} />}
    </div>
  );
}

export default App;

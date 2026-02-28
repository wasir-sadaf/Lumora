import { useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import MiniChart from '../components/charts/MiniChart';

const ImpactPage = () => {
  const { token } = useAuth();
  const [impact, setImpact] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await authApi.getImpactSummary(token);
        setImpact(data);
      } catch (err) {
        setError(err.message);
      }
    };

    load();
  }, [token]);

  const totals = impact?.totals || { foodSavedKg: 0, co2SavedKg: 0, waterSavedLiters: 0 };

  const chartData = useMemo(
    () => [
      { name: 'Food (kg)', value: totals.foodSavedKg || 0 },
      { name: 'CO2 (kg)', value: totals.co2SavedKg || 0 },
      { name: 'Water (L)', value: totals.waterSavedLiters || 0 }
    ],
    [totals]
  );

  return (
    <section className="dashboard-grid">
      <header className="dashboard-title">
        <h2>Impact</h2>
        <p>Track your total contribution across donating, claiming, and volunteering.</p>
      </header>

      {error ? <div className="error-box">{error}</div> : null}

      <div className="stats-grid">
        <StatCard label="Food Saved" value={totals.foodSavedKg || 0} unit=" kg" color="green" />
        <StatCard label="CO2 Reduced" value={totals.co2SavedKg || 0} unit=" kg" color="blue" />
        <StatCard label="Water Saved" value={totals.waterSavedLiters || 0} unit=" L" color="yellow" />
      </div>

      <MiniChart data={chartData} />

      <article className="panel-card">
        <h3>Action Progress</h3>
        <ProgressBar label="Food Goal (300kg)" value={totals.foodSavedKg || 0} max={300} />
        <ProgressBar label="CO2 Goal (700kg)" value={totals.co2SavedKg || 0} max={700} />
        <ProgressBar label="Water Goal (300000L)" value={totals.waterSavedLiters || 0} max={300000} />
      </article>
    </section>
  );
};

export default ImpactPage;

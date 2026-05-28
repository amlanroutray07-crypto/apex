import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useStats } from '../hooks/useStats';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function BodyMetrics() {
  const { user } = useAuth();
  const { fetchBodyMetrics, addBodyMetric, loading, error } = useStats(user?.id);
  const [metrics, setMetrics] = useState([]);
  
  const [weight, setWeight] = useState('');
  const [bodyFat, setBodyFat] = useState('');

  const loadData = () => {
    fetchBodyMetrics().then(setMetrics);
  };

  useEffect(() => {
    if (user) loadData();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!weight) return;
    const success = await addBodyMetric(parseFloat(weight), bodyFat ? parseFloat(bodyFat) : null);
    if (success) {
      setWeight('');
      setBodyFat('');
      loadData();
    }
  };

  const chartData = {
    labels: metrics.map(m => new Date(m.recorded_at).toLocaleDateString()),
    datasets: [
      {
        label: 'Body Weight (KG)',
        data: metrics.map(m => m.weight_kg),
        borderColor: '#ffffff',
        borderWidth: 2,
        tension: 0,
        pointBackgroundColor: '#0a0a0a',
        pointBorderColor: '#ffffff',
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    scales: {
      y: { grid: { color: '#333333' }, ticks: { color: '#9ca3af', font: { family: 'JetBrains Mono' } } },
      x: { grid: { color: '#333333' }, ticks: { color: '#9ca3af', font: { family: 'JetBrains Mono' } } }
    },
    plugins: {
      legend: { labels: { color: '#ffffff', font: { family: 'Bebas Neue', size: 16 } } }
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <h1 style={{ fontSize: '4rem', marginBottom: '2rem' }}>BODY METRICS</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)' }}>LOG DATA</h2>
          {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem' }}>Error: {error}</div>}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontFamily: 'Bebas Neue', display: 'block', marginBottom: '0.5rem' }}>WEIGHT (KG)</label>
              <input type="number" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} required className="data-font" />
            </div>
            <div>
              <label style={{ fontFamily: 'Bebas Neue', display: 'block', marginBottom: '0.5rem' }}>BODY FAT % (OPTIONAL)</label>
              <input type="number" step="0.1" value={bodyFat} onChange={e => setBodyFat(e.target.value)} className="data-font" />
            </div>
            <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '1rem' }}>
              RECORD
            </button>
          </form>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '1.5rem' }}>TREND</h2>
          {metrics.length > 0 ? (
            <Line data={chartData} options={chartOptions} />
          ) : (
            <p style={{ color: 'var(--text-secondary)' }}>No metrics logged yet.</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

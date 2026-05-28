import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useStats } from '../hooks/useStats';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { fetchHistory } = useStats(user?.id);
  const [stats, setStats] = useState({ sessions: 0, totalVolume: 0 });

  useEffect(() => {
    if (user) {
      fetchHistory().then(history => {
        let vol = 0;
        history.forEach(session => {
          session.sets?.forEach(set => {
            vol += (set.reps * set.weight_kg);
          });
        });
        setStats({ sessions: history.length, totalVolume: vol });
      });
    }
  }, [user, fetchHistory]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '4rem', margin: 0 }}>DASHBOARD</h1>
        <button className="btn-primary" onClick={() => navigate('/log')}>
          START WORKOUT
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="card">
          <h2 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Total Sessions</h2>
          <div className="data-font" style={{ fontSize: '4rem', color: 'var(--accent-color)' }}>
            {stats.sessions}
          </div>
        </div>

        <div className="card">
          <h2 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Total Volume (KG)</h2>
          <div className="data-font" style={{ fontSize: '4rem' }}>
            {stats.totalVolume.toLocaleString()}
          </div>
        </div>

        <div className="card" style={{ borderColor: 'var(--accent-color)' }}>
          <h2 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>Current Streak</h2>
          <div className="data-font" style={{ fontSize: '4rem' }}>
            0 <span style={{ fontSize: '2rem', color: 'var(--text-secondary)' }}>DAYS</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

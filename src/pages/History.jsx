import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useStats } from '../hooks/useStats';

export default function History() {
  const { user } = useAuth();
  const { fetchHistory, loading } = useStats(user?.id);
  const [history, setHistory] = useState([]);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (user) {
      fetchHistory().then(setHistory);
    }
  }, [user, fetchHistory]);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h1 style={{ fontSize: '4rem', marginBottom: '2rem' }}>HISTORY</h1>

      {loading ? (
        <p>LOADING HISTORY...</p>
      ) : history.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>No workouts recorded yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {history.map(session => (
            <div key={session.id} className="card" style={{ padding: 0, cursor: 'none' }} onClick={() => toggleExpand(session.id)}>
              <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ color: 'var(--accent-color)' }}>{session.name}</h2>
                  <span className="data-font" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {new Date(session.started_at).toLocaleString()}
                  </span>
                </div>
                <div className="data-font">
                  {session.sets?.length || 0} SETS
                </div>
              </div>

              {expandedId === session.id && (
                <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', borderTop: '1px solid var(--border-color)' }}>
                  <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {session.sets?.length > 0 ? session.sets.map((set, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--border-color)', paddingBottom: '0.5rem' }}>
                        <span style={{ fontFamily: 'Bebas Neue' }}>{set.exercises?.name}</span>
                        <span className="data-font">{set.weight_kg}KG × {set.reps}</span>
                      </div>
                    )) : (
                      <p style={{ color: 'var(--text-secondary)' }}>No sets recorded.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

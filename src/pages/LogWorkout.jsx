import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useWorkout } from '../hooks/useWorkout';
import { Check, Plus, Trash2 } from 'lucide-react';

export default function LogWorkout() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { fetchExercises, startSession, endSession, addSet, loading } = useWorkout(user?.id);
  
  const [exercises, setExercises] = useState([]);
  const [session, setSession] = useState(null);
  
  const [selectedExercise, setSelectedExercise] = useState('');
  const [sets, setSets] = useState([]);
  
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');

  useEffect(() => {
    fetchExercises().then(setExercises);
  }, [fetchExercises]);

  const handleStartSession = async () => {
    const s = await startSession('New Workout');
    if (s) setSession(s);
  };

  const handleFinishSession = async () => {
    if (!session) return;
    await endSession(session.id);
    navigate('/history');
  };

  const handleAddSet = async () => {
    if (!selectedExercise || !weight || !reps || !session) return;
    
    const newSet = await addSet(session.id, selectedExercise, parseInt(reps), parseFloat(weight));
    if (newSet) {
      setSets([...sets, { ...newSet, exercise: exercises.find(e => e.id === selectedExercise) }]);
      // Keep weight, reset reps
      setReps('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
    >
      <h1 style={{ fontSize: '4rem', marginBottom: '2rem' }}>LOG WORKOUT</h1>

      {!session ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <h2 style={{ marginBottom: '2rem' }}>Ready to crush it?</h2>
          <button className="btn-primary" onClick={handleStartSession} disabled={loading}>
            {loading ? 'INITIALIZING...' : 'START SESSION'}
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card">
            <h2 style={{ marginBottom: '1rem', color: 'var(--accent-color)' }}>ADD SET</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginBottom: '1rem' }}>
              <select 
                value={selectedExercise} 
                onChange={(e) => setSelectedExercise(e.target.value)}
              >
                <option value="">SELECT EXERCISE...</option>
                {exercises.map(ex => (
                  <option key={ex.id} value={ex.id}>{ex.name}</option>
                ))}
              </select>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
              <div>
                <label style={{ fontFamily: 'Bebas Neue', color: 'var(--text-secondary)' }}>WEIGHT (KG)</label>
                <input type="number" step="0.5" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="0" className="data-font" />
              </div>
              <div>
                <label style={{ fontFamily: 'Bebas Neue', color: 'var(--text-secondary)' }}>REPS</label>
                <input type="number" value={reps} onChange={(e) => setReps(e.target.value)} placeholder="0" className="data-font" />
              </div>
              <button 
                className="btn-primary" 
                onClick={handleAddSet} 
                disabled={loading || !selectedExercise || !weight || !reps}
                style={{ padding: '1rem' }}
              >
                <Plus size={24} />
              </button>
            </div>
          </div>

          <div className="card">
            <h2 style={{ marginBottom: '1rem' }}>CURRENT SESSION</h2>
            {sets.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No sets logged yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {sets.map((set, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)' }}>
                    <div>
                      <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', marginRight: '1rem' }}>{set.exercise?.name}</span>
                    </div>
                    <div className="data-font">
                      {set.weight_kg}KG × {set.reps}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="btn-secondary" onClick={handleFinishSession} style={{ borderColor: 'var(--success-color)', color: 'var(--success-color)' }}>
            FINISH WORKOUT
          </button>
        </div>
      )}
    </motion.div>
  );
}

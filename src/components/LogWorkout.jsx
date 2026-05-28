import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  { name: 'Cardio', icon: '🏃' },
  { name: 'Strength', icon: '💪' },
  { name: 'HIIT', icon: '⚡' },
  { name: 'Yoga', icon: '🧘' },
  { name: 'Cycling', icon: '🚴' },
  { name: 'Swimming', icon: '🏊' },
  { name: 'Other', icon: '✦' }
];

const MET_VALUES = {
  'Cardio': 7.0,
  'Strength': 5.0,
  'HIIT': 8.0,
  'Yoga': 3.0,
  'Cycling': 7.5,
  'Swimming': 6.0,
  'Other': 5.0
};

export function LogWorkout({ workouts, addWorkout, deleteWorkout, profile }) {
  const [form, setForm] = useState({
    name: '', category: 'Strength', duration: '', sets: '', reps: '', notes: '',
    date: new Date().toISOString().split('T')[0]
  });
  
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, closing: false });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(prev => prev ? { ...prev, closing: true } : null);
      setTimeout(() => setToast(null), 500);
    }, 2500);
  };

  // Auto calculate calories
  const durationNum = parseInt(form.duration) || 0;
  const weight = profile?.weight || 70; // default 70kg if none
  const met = MET_VALUES[form.category];
  const autoCalories = durationNum > 0 ? Math.round(durationNum * (met * 3.5 * weight) / 200) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.duration || !form.date) {
      showToast('Name, Duration, and Date are required.', 'error');
      return;
    }
    
    const newWorkout = {
      id: Date.now(),
      name: form.name,
      category: form.category,
      duration: durationNum,
      calories: autoCalories,
      sets: form.sets,
      reps: form.reps,
      date: form.date,
      notes: form.notes,
      timestamp: new Date().toISOString()
    };
    
    addWorkout(newWorkout);
    showToast('Workout logged successfully!');
    setForm(prev => ({ ...prev, name: '', duration: '', sets: '', reps: '', notes: '' }));
  };

  const recentActivity = workouts.slice(0, 5);

  return (
    <section className="container" id="log" style={{ padding: '80px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
      
      {/* Left Column: Form */}
      <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <h2 className="font-bebas" style={{ fontSize: '40px', lineHeight: 1 }}>[ LOG WORKOUT ]</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CATEGORIES.map(cat => (
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button" 
                key={cat.name}
                onClick={() => setForm(prev => ({ ...prev, category: cat.name }))}
                style={{
                  padding: '8px 16px', borderRadius: '100px', border: `1px solid ${form.category === cat.name ? 'var(--accent)' : 'var(--border)'}`,
                  background: form.category === cat.name ? 'var(--accent)' : 'transparent',
                  color: form.category === cat.name ? 'var(--bg)' : 'var(--text)',
                  fontSize: '14px', transition: 'background 0.2s, color 0.2s, border 0.2s',
                  display: 'flex', alignItems: 'center', gap: '6px'
                }}
              >
                <span>{cat.icon}</span> {cat.name}
              </motion.button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label className="label">Exercise / Activity</label>
            <input 
              type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'white', padding: '12px', outline: 'none' }} 
              placeholder="e.g. Heavy Squats"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label className="label">Duration (min)</label>
              <input type="number" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})}
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'white', padding: '12px', outline: 'none' }} placeholder="45" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label className="label text-accent">Est. Calories Burned</label>
              <div style={{ background: 'var(--surface-3)', border: '1px dashed var(--accent)', color: 'var(--accent)', padding: '12px', display: 'flex', alignItems: 'center' }}>
                <span className="font-bebas" style={{ fontSize: '24px', lineHeight: 1 }}>{autoCalories}</span>
                <span className="label" style={{ marginLeft: '8px', color: 'var(--accent)' }}>KCAL</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label className="label">Sets (Optional)</label>
              <input type="number" value={form.sets} onChange={e => setForm({...form, sets: e.target.value})}
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'white', padding: '12px', outline: 'none' }} placeholder="3" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label className="label">Reps / Distance (Optional)</label>
              <input type="text" value={form.reps} onChange={e => setForm({...form, reps: e.target.value})}
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'white', padding: '12px', outline: 'none' }} placeholder="10 / 5km" />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label className="label">Date</label>
              <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})}
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'white', padding: '12px', outline: 'none', colorScheme: 'dark' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label className="label">Notes (Optional)</label>
              <input type="text" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'white', padding: '12px', outline: 'none' }} placeholder="Felt strong" />
            </div>
          </div>

          <motion.button 
            whileHover={{ y: -2, filter: 'brightness(1.1)' }}
            whileTap={{ scale: 0.98 }}
            type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>
            LOG WORKOUT →
          </motion.button>
        </form>
      </div>

      {/* Right Column: Recent Activity */}
      <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <h2 className="font-bebas" style={{ fontSize: '40px', lineHeight: 1 }}>[ Recent Activity ]</h2>
        
        {recentActivity.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--muted)', textAlign: 'center' }}>
            <span style={{ fontSize: '48px', marginBottom: '16px' }}>📭</span>
            <p>No workouts logged yet.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <AnimatePresence mode="popLayout">
              {recentActivity.map(workout => {
                const catConfig = CATEGORIES.find(c => c.name === workout.category) || CATEGORIES[0];
                return (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, x: 50, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    key={workout.id} 
                    className="apex-card" 
                    style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ width: '48px', height: '48px', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', borderRadius: '4px' }}>
                        {catConfig.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: '18px', fontWeight: 500 }}>{workout.name}</div>
                        <div className="label" style={{ marginTop: '4px' }}>
                          {new Date(workout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} 
                          {workout.sets && workout.reps ? ` • ${workout.sets} × ${workout.reps}` : ''}
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                      <div className="font-bebas text-accent" style={{ fontSize: '32px' }}>
                        {workout.calories} <span style={{ fontSize: '16px', color: 'var(--muted)'}}>KCAL</span>
                      </div>
                      <motion.button 
                        whileHover={{ backgroundColor: 'var(--accent-red)', borderColor: 'var(--accent-red)', color: 'var(--text)' }}
                        onClick={() => deleteWorkout(workout.id)}
                        style={{ 
                          width: '32px', height: '32px', borderRadius: '50%', background: 'transparent', 
                          border: '1px solid var(--border)', color: 'var(--muted)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'none'
                        }}
                      >
                        ✕
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {toast && (
        <div className="toast-container">
          <div className={`toast ${toast.type} ${toast.closing ? 'closing' : ''}`}>
            {toast.message}
          </div>
        </div>
      )}
    </section>
  );
}

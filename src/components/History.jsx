import React from 'react';

const CATEGORIES = {
  'Cardio': '🏃',
  'Strength': '💪',
  'HIIT': '⚡',
  'Yoga': '🧘',
  'Cycling': '🚴',
  'Swimming': '🏊',
  'Other': '✦'
};

export function History({ workouts, deleteWorkout }) {
  // Group workouts by "Month Year" (e.g., "MAY 2025")
  const groupedWorkouts = workouts.reduce((groups, workout) => {
    const d = new Date(workout.date);
    const monthYear = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase();
    if (!groups[monthYear]) {
      groups[monthYear] = [];
    }
    groups[monthYear].push(workout);
    return groups;
  }, {});

  return (
    <section className="container" id="history" style={{ padding: '80px 24px', paddingBottom: '120px' }}>
      <div className="reveal">
        <h2 className="font-bebas" style={{ fontSize: '64px', lineHeight: 1, marginBottom: '48px', borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>
          [ FULL HISTORY ]
        </h2>
        
        {workouts.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '200px', color: 'var(--muted)', textAlign: 'center' }}>
            <span style={{ fontSize: '48px', marginBottom: '16px' }}>📭</span>
            <p>No workouts logged yet.</p>
          </div>
        ) : (
          Object.entries(groupedWorkouts).map(([monthYear, monthWorkouts]) => (
            <div key={monthYear} style={{ marginBottom: '48px' }}>
              <h3 className="font-bebas label" style={{ fontSize: '24px', letterSpacing: '4px', marginBottom: '24px', color: 'var(--muted)' }}>
                {monthYear}
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {monthWorkouts.map(workout => (
                  <div key={workout.id} className="apex-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                      <div style={{ fontSize: '48px' }}>
                        {CATEGORIES[workout.category] || '✦'}
                      </div>
                      <div>
                        <div style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>
                          {new Date(workout.date).getDate().toString().padStart(2, '0')} - {workout.name}
                        </div>
                        <div className="label" style={{ display: 'flex', gap: '16px' }}>
                          <span>⏱ {workout.duration} MIN</span>
                          <span className="text-accent">🔥 {workout.calories} KCAL</span>
                          {workout.sets && workout.reps && (
                            <span>⚖️ {workout.sets} × {workout.reps}</span>
                          )}
                        </div>
                        {workout.notes && (
                          <div style={{ fontStyle: 'italic', color: 'var(--muted)', marginTop: '8px', fontSize: '14px' }}>
                            "{workout.notes}"
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => deleteWorkout(workout.id)}
                      style={{ 
                        width: '40px', height: '40px', borderRadius: '50%', background: 'transparent', 
                        border: '1px solid var(--border)', color: 'var(--muted)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.2s', fontSize: '16px'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = 'var(--accent-red)';
                        e.currentTarget.style.borderColor = 'var(--accent-red)';
                        e.currentTarget.style.color = 'var(--text)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.borderColor = 'var(--border)';
                        e.currentTarget.style.color = 'var(--muted)';
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

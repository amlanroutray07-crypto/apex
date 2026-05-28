import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function ProfileModal({ profile, updateProfile }) {
  const [isOpen, setIsOpen] = useState(!profile);
  const [weight, setWeight] = useState(profile?.weight || '');
  const [height, setHeight] = useState(profile?.height || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (weight && height) {
      updateProfile(weight, height);
      setIsOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(8, 8, 8, 0.85)', backdropFilter: 'blur(20px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 10000
        }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="apex-card"
            style={{ width: '100%', maxWidth: '400px', padding: '48px 32px', border: '1px solid var(--border)' }}
          >
            <div className="font-bebas text-accent" style={{ fontSize: '48px', lineHeight: 1, marginBottom: '8px', textAlign: 'center' }}>
              INITIALIZE CALIBRATION
            </div>
            <p className="label" style={{ textAlign: 'center', marginBottom: '32px' }}>
              Set your metrics for smart calorie calculation.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label className="label">Weight (kg)</label>
                <input 
                  type="number" step="0.1" autoFocus
                  value={weight} onChange={e => setWeight(e.target.value)}
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'white', padding: '16px', outline: 'none', fontSize: '18px' }} 
                  placeholder="e.g. 75"
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label className="label">Height (cm)</label>
                <input 
                  type="number"
                  value={height} onChange={e => setHeight(e.target.value)}
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'white', padding: '16px', outline: 'none', fontSize: '18px' }} 
                  placeholder="e.g. 180"
                />
              </div>
              <motion.button 
                whileHover={{ y: -2, filter: 'brightness(1.1)' }}
                whileTap={{ scale: 0.95 }}
                type="submit" className="btn-primary" style={{ marginTop: '16px' }}>
                SAVE METRICS
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

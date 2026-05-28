import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <h1 style={{ fontSize: '4rem', marginBottom: '2rem' }}>SETTINGS</h1>
      
      <div className="card" style={{ maxWidth: '600px' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>PROFILE</h2>
          <p className="data-font" style={{ fontSize: '1.2rem' }}>
            {user?.user_metadata?.display_name || 'ATHLETE'}
          </p>
          <p className="data-font" style={{ color: 'var(--text-secondary)' }}>
            {user?.email}
          </p>
        </div>

        <div style={{ borderTop: '2px solid var(--border-color)', paddingTop: '2rem' }}>
          <button className="btn-secondary" onClick={handleSignOut} style={{ color: 'var(--error-color)', borderColor: 'var(--error-color)' }}>
            SIGN OUT
          </button>
        </div>
      </div>
    </motion.div>
  );
}

import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';

export default function Auth() {
  const { signIn, signUp } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        if (!displayName) throw new Error("Display Name is required");
        await signUp(email, password, displayName);
      }
    } catch (err) {
      const msg = err.message || '';
      if (msg.includes('Failed to fetch') || msg.includes('NetworkError') || msg.includes('fetch')) {
        setError('Connection failed. Check your Supabase URL and API key in the .env file.');
      } else if (msg.includes('Invalid login')) {
        setError('Invalid email or password.');
      } else if (msg.includes('already registered')) {
        setError('This email is already registered. Try signing in.');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--bg-color)' }}>
      <motion.div 
        className="card" 
        style={{ width: '100%', maxWidth: '400px', border: '2px solid var(--border-color)', padding: '2rem' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: 'var(--accent-color)', textAlign: 'center' }}>APEX</h1>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Track Your Limits</h2>
        
        {error && (
          <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--error-color)', padding: '1rem', marginBottom: '1rem', border: '1px solid var(--error-color)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {!isLogin && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '1px' }}>Display Name</label>
              <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required placeholder="IRON LIFTER" />
            </div>
          )}
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '1px' }}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="grind@apex.com" />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '1px' }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: '1rem' }}>
            {loading ? 'Processing...' : (isLogin ? 'Enter' : 'Join')}
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            style={{ color: 'var(--text-secondary)', textDecoration: 'underline', fontSize: '1rem', fontFamily: 'DM Sans' }}
          >
            {isLogin ? "No account? Join the ranks." : "Already an athlete? Enter."}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

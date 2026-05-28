import { motion } from 'framer-motion';

export function Hero({ stats }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const item = {
    hidden: { y: "100%", opacity: 0 },
    show: { y: "0%", opacity: 1, transition: { type: "spring", damping: 20, stiffness: 100 } }
  };

  return (
    <section className="hero-section" style={{ position: 'relative', height: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: '48px' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
        opacity: 0.02,
        pointerEvents: 'none',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute', top: '20%', right: '-10%', width: '800px', height: '800px',
        background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
        opacity: 0.04, filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-10%', width: '600px', height: '600px',
        background: 'radial-gradient(circle, var(--accent-blue) 0%, transparent 70%)',
        opacity: 0.03, filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '48px' }}>
        <div className="hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="label" style={{ marginBottom: '24px' }}>
            [ Personal Fitness Tracker ]
          </motion.div>
          
          <motion.h1 
            variants={container} initial="hidden" animate="show"
            className="hero-title font-bebas" style={{ fontSize: 'clamp(80px, 14vw, 200px)', lineHeight: '0.88', margin: 0, textTransform: 'uppercase' }}>
            <div className="line" style={{ overflow: 'hidden' }}>
              <motion.div variants={item}>TRACK</motion.div>
            </div>
            <div className="line" style={{ overflow: 'hidden' }}>
              <motion.div variants={item}>YOUR</motion.div>
            </div>
            <div className="line" style={{ overflow: 'hidden' }}>
              <motion.div variants={item} className="text-accent">LIMITS.</motion.div>
            </div>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
            style={{ maxWidth: '360px', color: 'var(--muted)', marginTop: '32px', lineHeight: '1.7' }}>
            A precision dashboard for self-driven individuals. Log daily workouts, monitor calories, track streaks, and visualize health progress. Data stays local.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, type: "spring" }}
          className="hero-stats" style={{ display: 'flex', flexDirection: 'column', gap: '32px', alignItems: 'flex-end', textAlign: 'right' }}>
          <div>
            <div className="label">Total Workouts</div>
            <div className="font-bebas" style={{ fontSize: '48px', lineHeight: 1 }}>{stats.totalWorkouts}</div>
          </div>
          <div>
            <div className="label">Total Calories</div>
            <div className="font-bebas" style={{ fontSize: '48px', lineHeight: 1 }}>{stats.totalCalories.toLocaleString()}</div>
          </div>
          <div>
            <div className="label">Current Streak</div>
            <div className="font-bebas" style={{ fontSize: '48px', lineHeight: 1 }}>{stats.currentStreak} <span style={{fontSize:'24px', color:'var(--muted)'}}>DAYS</span></div>
          </div>
          
          <div className="scroll-indicator" style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="label" style={{ transform: 'rotate(90deg)', transformOrigin: 'left', marginBottom: '40px', letterSpacing: '4px' }}>SCROLL</div>
            <div style={{ width: '1px', height: '60px', background: 'var(--border)', position: 'relative', overflow: 'hidden' }}>
              <motion.div 
                animate={{ y: ["-100%", "200%"] }} 
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '50%', background: 'var(--accent)' }} 
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

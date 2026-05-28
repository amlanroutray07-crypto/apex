import { useEffect, useRef, useState } from 'react';
import { TiltCard } from './TiltCard';

function easeOutExpo(x) {
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function AnimatedCounter({ value, duration = 1600 }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);

  useEffect(() => {
    let startTimestamp = null;
    let observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        window.requestAnimationFrame(step);
        observer.disconnect();
      }
    });

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = timestamp - startTimestamp;
      const fraction = Math.min(progress / duration, 1);
      const easedProgress = easeOutExpo(fraction);
      
      setCount(Math.floor(easedProgress * value));
      
      if (progress < duration) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    return () => observer.disconnect();
  }, [value, duration]);

  return <span ref={nodeRef}>{count}</span>;
}

export function StatsRow({ stats }) {
  const rowRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = rowRef.current.querySelectorAll('.reveal');
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.1}s`;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="container" style={{ padding: '80px 24px', perspective: '1000px' }}>
      <div ref={rowRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
        
        <TiltCard className="reveal" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="label">🏃 Total Workouts</div>
          <div className="font-bebas" style={{ fontSize: '56px', lineHeight: 1 }}>
            <AnimatedCounter value={stats.totalWorkouts} />
          </div>
          <div className="label">↑ All time</div>
        </TiltCard>

        <TiltCard className="reveal" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="label">🔥 Calories Burned</div>
          <div className="font-bebas" style={{ fontSize: '56px', lineHeight: 1 }}>
            <AnimatedCounter value={stats.totalCalories} /><span style={{ fontSize: '24px', color: 'var(--muted)'}}>KCAL</span>
          </div>
          <div className="label">↑ Total logged</div>
        </TiltCard>

        <TiltCard className="reveal" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="label">⏱ Active Minutes</div>
          <div className="font-bebas" style={{ fontSize: '56px', lineHeight: 1 }}>
            <AnimatedCounter value={stats.totalMinutes} /><span style={{ fontSize: '24px', color: 'var(--muted)'}}>MIN</span>
          </div>
          <div className="label">↑ All sessions</div>
        </TiltCard>

        <TiltCard className="reveal" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="label text-accent">⚡ Current Streak</div>
          <div className="font-bebas text-accent" style={{ fontSize: '56px', lineHeight: 1 }}>
            <AnimatedCounter value={stats.currentStreak} /><span style={{ fontSize: '24px'}}>DAYS</span>
          </div>
          <div className="label">Keep it going!</div>
        </TiltCard>

      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { TiltCard } from './TiltCard';

// Custom tooltip styling for Chart.js
const customTooltip = {
  backgroundColor: '#1a1a1a',
  titleFont: { family: 'Bebas Neue', size: 20 },
  bodyFont: { family: 'DM Sans', size: 14 },
  padding: 12,
  borderColor: '#C8F135',
  borderWidth: 1,
  displayColors: false,
};

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    duration: 1200,
    easing: 'easeOutQuart',
  },
  plugins: {
    legend: { display: false },
    tooltip: customTooltip,
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#555', font: { family: 'DM Sans', size: 10 } } },
    y: { grid: { color: '#222' }, border: { display: false }, ticks: { color: '#555', font: { family: 'JetBrains Mono', size: 10 } } }
  }
};

export function ChartsDashboard({ chartData, workouts }) {
  const weeklyRef = useRef(null);
  const donutRef = useRef(null);
  const trendRef = useRef(null);
  const monthlyRef = useRef(null);
  
  // Chart instances
  const charts = useRef({ weekly: null, donut: null, trend: null, monthly: null });

  useEffect(() => {
    // Only proceed if window.Chart is loaded
    if (!window.Chart) return;

    // Helper to initialize a chart when it comes into view
    const initChart = (canvasRef, chartKey, config) => {
      if (charts.current[chartKey]) {
        charts.current[chartKey].destroy();
      }
      charts.current[chartKey] = new window.Chart(canvasRef.current, config);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targetId = entry.target.id;
          if (targetId === 'chart-weekly' && weeklyRef.current && !charts.current.weekly) {
            initChart(weeklyRef, 'weekly', {
              type: 'bar',
              data: {
                labels: chartData.weekly.labels,
                datasets: [{
                  data: chartData.weekly.data,
                  backgroundColor: (context) => {
                    const max = Math.max(...chartData.weekly.data, 1);
                    const val = context.raw;
                    return val === max ? '#C8F135' : 'rgba(200, 241, 53, 0.3)';
                  },
                  borderRadius: 4
                }]
              },
              options: commonOptions
            });
          }
          if (targetId === 'chart-donut' && donutRef.current && !charts.current.donut) {
            initChart(donutRef, 'donut', {
              type: 'doughnut',
              data: {
                labels: Object.keys(chartData.categories),
                datasets: [{
                  data: Object.values(chartData.categories),
                  backgroundColor: ['#C8F135', '#FF3D3D', '#4FC8E8', '#9B51E0', '#F2994A', '#27AE60', '#F0F0F0'],
                  borderWidth: 0,
                  hoverOffset: 10
                }]
              },
              options: {
                ...commonOptions,
                cutout: '75%',
                scales: { x: { display: false }, y: { display: false } },
                plugins: {
                  ...commonOptions.plugins,
                  tooltip: { ...customTooltip, displayColors: true }
                }
              }
            });
          }
          if (targetId === 'chart-trend' && trendRef.current && !charts.current.trend) {
            initChart(trendRef, 'trend', {
              type: 'line',
              data: {
                labels: chartData.trend.labels,
                datasets: [{
                  data: chartData.trend.data,
                  borderColor: '#C8F135',
                  backgroundColor: 'rgba(200, 241, 53, 0.1)',
                  borderWidth: 2,
                  fill: true,
                  tension: 0.4,
                  pointBackgroundColor: '#080808',
                  pointBorderColor: '#C8F135',
                  pointRadius: 4
                }]
              },
              options: commonOptions
            });
          }
          if (targetId === 'chart-monthly' && monthlyRef.current && !charts.current.monthly) {
            initChart(monthlyRef, 'monthly', {
              type: 'bar',
              data: {
                labels: chartData.monthly.labels,
                datasets: [{
                  data: chartData.monthly.data,
                  backgroundColor: '#4FC8E8',
                  borderRadius: 4
                }]
              },
              options: commonOptions
            });
          }
        }
      });
    }, { threshold: 0.2 });

    if (weeklyRef.current) observer.observe(weeklyRef.current.parentElement);
    if (donutRef.current) observer.observe(donutRef.current.parentElement);
    if (trendRef.current) observer.observe(trendRef.current.parentElement);
    if (monthlyRef.current) observer.observe(monthlyRef.current.parentElement);

    return () => {
      observer.disconnect();
      Object.values(charts.current).forEach(c => c && c.destroy());
      charts.current = { weekly: null, donut: null, trend: null, monthly: null };
    };
  }, [chartData]); // Re-run when data changes to destroy and re-create charts when scrolled into view

  // Streak Calendar logic (28 days)
  const today = new Date();
  today.setHours(0,0,0,0);
  const calendarDays = [];
  
  const workoutDates = new Set(workouts.map(w => {
    const d = new Date(w.date);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  }));

  // Build last 28 days
  for (let i = 27; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    calendarDays.push({
      date: d,
      active: workoutDates.has(d.getTime())
    });
  }

  // Find day of week for the first day in our calendar to offset if we wanted a true calendar,
  // but the prompt says "7-column CSS grid (S M T W T F S headers)", so we just lay them out.
  // Wait, 28 days is exactly 4 weeks. If we just list them, they won't align to headers correctly unless we pad.
  // Let's calculate the padding for the first day.
  const firstDayOfWeek = calendarDays[0].date.getDay(); // 0 is Sunday
  const paddedDays = Array(firstDayOfWeek).fill(null).concat(calendarDays);

  return (
    <section className="container" id="progress" style={{ padding: '80px 24px', display: 'flex', flexDirection: 'column', gap: '48px' }}>
      
      {/* ROW 1: Weekly & Donut */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        
        {/* Weekly Calories */}
        <TiltCard className="reveal" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
            <div>
              <div className="label">Weekly Burn</div>
              <div className="font-bebas" style={{ fontSize: '40px', lineHeight: 1 }}>
                {chartData.weekly.data.reduce((a,b)=>a+b, 0)} <span style={{fontSize: '20px', color: 'var(--muted)'}}>KCAL</span>
              </div>
            </div>
          </div>
          <div id="chart-weekly" style={{ height: '300px', position: 'relative' }}>
            <canvas ref={weeklyRef}></canvas>
          </div>
        </TiltCard>

        {/* Workout Mix */}
        <TiltCard className="reveal" style={{ padding: '32px', display: 'flex', flexDirection: 'column' }}>
          <div className="label" style={{ marginBottom: '24px' }}>Workout Mix</div>
          <div id="chart-donut" style={{ height: '200px', position: 'relative', margin: '0 auto', width: '100%' }}>
            <canvas ref={donutRef}></canvas>
            {/* Center label */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none' }}>
              <div className="font-bebas" style={{ fontSize: '40px', lineHeight: 1 }}>{workouts.length}</div>
              <div className="label">TOTAL</div>
            </div>
          </div>
          <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            {Object.entries(chartData.categories).map(([name, count], i) => {
              const colors = ['#C8F135', '#FF3D3D', '#4FC8E8', '#9B51E0', '#F2994A', '#27AE60', '#F0F0F0'];
              const pct = Math.round((count / workouts.length) * 100);
              return (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: colors[i % colors.length] }} />
                  <span style={{ color: 'var(--text)' }}>{name}</span>
                  <span style={{ color: 'var(--muted)' }} className="font-mono">{pct}%</span>
                </div>
              );
            })}
          </div>
        </TiltCard>

      </div>

      {/* ROW 2: Trend, Monthly, Streak */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        
        {/* Duration Trend */}
        <TiltCard className="reveal" style={{ padding: '32px' }}>
          <div className="label" style={{ marginBottom: '24px' }}>Duration Trend (Last 14)</div>
          <div id="chart-trend" style={{ height: '200px', position: 'relative' }}>
            <canvas ref={trendRef}></canvas>
          </div>
        </TiltCard>

        {/* Monthly Volume */}
        <TiltCard className="reveal" style={{ padding: '32px' }}>
          <div className="label" style={{ marginBottom: '24px' }}>Monthly Volume</div>
          <div id="chart-monthly" style={{ height: '200px', position: 'relative' }}>
            <canvas ref={monthlyRef}></canvas>
          </div>
        </TiltCard>

        {/* Streak Calendar */}
        <TiltCard className="reveal" style={{ padding: '32px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div className="label">Activity Calendar</div>
            <div className="font-bebas text-accent" style={{ fontSize: '24px' }}>28 DAYS</div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center', marginBottom: '16px' }}>
            {['S','M','T','W','T','F','S'].map((day, i) => (
              <div key={i} className="label">{day}</div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', flex: 1 }}>
            {paddedDays.map((dayObj, i) => {
              if (!dayObj) return <div key={i} />; // padding empty cell
              return (
                <div 
                  key={i} 
                  title={dayObj.date.toLocaleDateString()}
                  style={{
                    aspectRatio: '1/1',
                    background: dayObj.active ? 'var(--accent)' : 'var(--surface-2)',
                    opacity: dayObj.active ? 1 : 0.4,
                    borderRadius: '2px',
                    transition: 'all 0.2s',
                    cursor: 'none'
                  }}
                  onMouseEnter={e => { if(!dayObj.active) e.target.style.opacity = 0.8; }}
                  onMouseLeave={e => { if(!dayObj.active) e.target.style.opacity = 0.4; }}
                />
              );
            })}
          </div>
        </TiltCard>

      </div>

      {/* Global CSS adjustments for mobile */}
      <style>{`
        @media (max-width: 900px) {
          #progress > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

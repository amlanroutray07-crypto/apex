import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useAuth } from '../hooks/useAuth';
import { useStats } from '../hooks/useStats';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Progress() {
  const { user } = useAuth();
  const { fetchHistory } = useStats(user?.id);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    if (user) {
      fetchHistory().then(history => {
        // Reverse to show chronological order
        const chronological = [...history].reverse();
        
        const labels = chronological.map(session => new Date(session.started_at).toLocaleDateString());
        const dataPoints = chronological.map(session => {
          let vol = 0;
          session.sets?.forEach(set => {
            vol += (set.reps * set.weight_kg);
          });
          return vol;
        });

        setChartData({
          labels,
          datasets: [
            {
              label: 'Workout Volume (KG)',
              data: dataPoints,
              borderColor: '#FF003C', // Accent color
              backgroundColor: 'rgba(255, 0, 60, 0.1)',
              borderWidth: 2,
              tension: 0, // brutalist sharp lines
              pointBackgroundColor: '#0a0a0a',
              pointBorderColor: '#FF003C',
              pointRadius: 4,
              pointHoverRadius: 6,
            }
          ]
        });
      });
    }
  }, [user, fetchHistory]);

  const options = {
    responsive: true,
    scales: {
      y: {
        grid: {
          color: '#333333',
        },
        ticks: {
          color: '#9ca3af',
          font: { family: 'JetBrains Mono' }
        }
      },
      x: {
        grid: {
          color: '#333333',
        },
        ticks: {
          color: '#9ca3af',
          font: { family: 'JetBrains Mono' }
        }
      }
    },
    plugins: {
      legend: {
        labels: {
          color: '#ffffff',
          font: { family: 'Bebas Neue', size: 16 }
        }
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 style={{ fontSize: '4rem', marginBottom: '2rem' }}>PROGRESS</h1>
      
      <div className="card" style={{ height: '400px' }}>
        {chartData ? (
          <Line data={chartData} options={options} />
        ) : (
          <p>LOADING DATA...</p>
        )}
      </div>
    </motion.div>
  );
}

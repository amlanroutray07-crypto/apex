import { useState, useEffect, useMemo } from 'react';

export function useWorkouts() {
  const [workouts, setWorkouts] = useState(() => {
    try {
      const stored = localStorage.getItem('apexWorkouts');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to parse workouts', e);
      return [];
    }
  });

  const [profile, setProfile] = useState(() => {
    try {
      const stored = localStorage.getItem('apexProfile');
      // default weight 70kg if none
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem('apexWorkouts', JSON.stringify(workouts));
  }, [workouts]);

  useEffect(() => {
    if (profile) {
      localStorage.setItem('apexProfile', JSON.stringify(profile));
    }
  }, [profile]);

  const addWorkout = (workout) => {
    setWorkouts(prev => [workout, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
  };

  const deleteWorkout = (id) => {
    setWorkouts(prev => prev.filter(w => w.id !== id));
  };

  const updateProfile = (weight, height) => {
    setProfile({ weight: parseFloat(weight), height: parseFloat(height) });
  };

  // Computed Stats
  const stats = useMemo(() => {
    const totalWorkouts = workouts.length;
    const totalCalories = workouts.reduce((sum, w) => sum + (parseInt(w.calories) || 0), 0);
    const totalMinutes = workouts.reduce((sum, w) => sum + (parseInt(w.duration) || 0), 0);

    let currentStreak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const workoutDates = new Set(workouts.map(w => {
      const d = new Date(w.date);
      return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    }));

    let checkDate = new Date(today);
    if (!workoutDates.has(checkDate.getTime())) {
      checkDate.setDate(checkDate.getDate() - 1);
    }
    
    while (workoutDates.has(checkDate.getTime())) {
      currentStreak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    return { totalWorkouts, totalCalories, totalMinutes, currentStreak };
  }, [workouts]);

  const chartData = useMemo(() => {
    const weeklyLabels = [];
    const weeklyCaloriesData = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      weeklyLabels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
      
      const dateStr = d.toISOString().split('T')[0];
      const dayCals = workouts
        .filter(w => w.date.startsWith(dateStr))
        .reduce((sum, w) => sum + (parseInt(w.calories) || 0), 0);
      weeklyCaloriesData.push(dayCals);
    }

    const categoryCounts = {};
    workouts.forEach(w => {
      categoryCounts[w.category] = (categoryCounts[w.category] || 0) + 1;
    });

    const recent14 = [...workouts].slice(0, 14).reverse();
    const trendLabels = recent14.map((_, i) => `#${i+1}`);
    const trendData = recent14.map(w => w.duration);

    const monthlyLabels = [];
    const monthlyData = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthStr = d.toLocaleDateString('en-US', { month: 'short' });
      monthlyLabels.push(monthStr);
      
      const monthYear = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const monthCount = workouts.filter(w => w.date.startsWith(monthYear)).length;
      monthlyData.push(monthCount);
    }

    return {
      weekly: { labels: weeklyLabels, data: weeklyCaloriesData },
      categories: categoryCounts,
      trend: { labels: trendLabels, data: trendData },
      monthly: { labels: monthlyLabels, data: monthlyData }
    };
  }, [workouts]);

  return { workouts, addWorkout, deleteWorkout, stats, chartData, profile, updateProfile };
}

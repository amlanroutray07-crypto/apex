import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export function useStats(userId) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch sessions and their sets
      const { data, error: err } = await supabase
        .from('workout_sessions')
        .select(`
          *,
          sets (*, exercises (name, muscle_group))
        `)
        .eq('user_id', userId)
        .order('started_at', { ascending: false });
        
      if (err) throw err;
      return data;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const fetchBodyMetrics = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error: err } = await supabase
        .from('body_metrics')
        .select('*')
        .eq('user_id', userId)
        .order('recorded_at', { ascending: true });
        
      if (err) throw err;
      return data;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const addBodyMetric = async (weight, bodyFat) => {
    setLoading(true);
    try {
      const { error: err } = await supabase
        .from('body_metrics')
        .insert([{
          user_id: userId,
          weight_kg: weight,
          body_fat_pct: bodyFat,
          recorded_at: new Date().toISOString()
        }]);
      if (err) throw err;
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    fetchHistory,
    fetchBodyMetrics,
    addBodyMetric
  };
}

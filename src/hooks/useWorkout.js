import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export function useWorkout(userId) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const startSession = async (name = 'Workout') => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: err } = await supabase
        .from('workout_sessions')
        .insert([{ user_id: userId, name, started_at: new Date().toISOString() }])
        .select()
        .single();
      
      if (err) throw err;
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const endSession = async (sessionId) => {
    setLoading(true);
    try {
      const { data, error: err } = await supabase
        .from('workout_sessions')
        .update({ ended_at: new Date().toISOString() })
        .eq('id', sessionId)
        .select()
        .single();
      
      if (err) throw err;
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const addSet = async (sessionId, exerciseId, reps, weightKg) => {
    setLoading(true);
    try {
      const { data, error: err } = await supabase
        .from('sets')
        .insert([{
          session_id: sessionId,
          exercise_id: exerciseId,
          reps,
          weight_kg: weightKg,
          logged_at: new Date().toISOString()
        }])
        .select();

      if (err) throw err;
      return data[0];
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchExercises = useCallback(async () => {
    const { data, error } = await supabase
      .from('exercises')
      .select('*')
      .order('name');
    if (error) {
      console.error(error);
      return [];
    }
    return data;
  }, []);

  return {
    loading,
    error,
    startSession,
    endSession,
    addSet,
    fetchExercises
  };
}

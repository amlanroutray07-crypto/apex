import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import LogWorkout from './pages/LogWorkout';
import History from './pages/History';
import Progress from './pages/Progress';
import BodyMetrics from './pages/BodyMetrics';
import Settings from './pages/Settings';

function Layout({ children }) {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <Layout><Dashboard /></Layout>
        } />
        
        <Route path="/log" element={
          <Layout><LogWorkout /></Layout>
        } />
        
        <Route path="/history" element={
          <Layout><History /></Layout>
        } />
        
        <Route path="/progress" element={
          <Layout><Progress /></Layout>
        } />
        
        <Route path="/metrics" element={
          <Layout><BodyMetrics /></Layout>
        } />
        
        <Route path="/settings" element={
          <Layout><Settings /></Layout>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

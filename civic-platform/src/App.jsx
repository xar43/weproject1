import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Camera, MapPin, AlertCircle, X, Send, LayoutDashboard, User, CheckCircle, Clock, AlertTriangle, Home } from 'lucide-react';
import WelcomeScreen from './components/auth/WelcomeScreen';
import LoginPage from './components/auth/LoginPage';
import RegisterCitizen from './components/auth/RegisterCitizen';
import RegisterOfficial from './components/auth/RegisterOfficial';
import PublicDashboard from './components/dashboard/PublicDashboard';
import CitizenDashboard from './components/dashboard/CitizenDashboard';
import SocialContributors from './components/community/SocialContributors';
import IssueDetail from './components/issues/IssueDetail';

const AppWrapper = () => {
  const navigate = useNavigate();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (newTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  };

  const handleLoginSuccess = () => navigate('/dashboard');
  const handleRegisterSuccess = () => navigate('/dashboard');

  return (
   <div className={theme === 'dark' ? 'dark' : ''}>
    {/* Add bg-white and dark:bg-gray-950 here to cover the whole page */}
    <div className="min-h-screen w-full bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        {/* Global Floating Actions (Bottom Left) */}
        <div className="fixed bottom-28 left-6 z-[60] flex flex-col gap-3">
          {/* Home Button */}
          <button
            onClick={() => navigate('/')}
            className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-full shadow-2xl flex items-center justify-center border-2 border-white dark:border-gray-900 text-white hover:scale-110 active:scale-95 transition-all"
            title="Home / Welcome Dashboard"
          >
            <Home size={20} />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={()=>{
              alert("Issue Reported Successfully!"); 
              setIsFormOpen(false); 
              navigate('/dashboard');
            }}
            className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-2xl flex items-center justify-center border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-yellow-400 hover:scale-110 active:scale-95 transition-all"
            title="Toggle Theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>

        <Routes>
          <Route path="/" element={
            <PublicDashboard onJoin={() => navigate('/auth')} />
          } />
          <Route path="/auth" element={
            <WelcomeScreen
              onLogin={() => navigate('/login')}
              onCreateAccount={() => navigate('/register')}
              onGuest={() => navigate('/dashboard')}
            />
          } />
          <Route path="/login" element={
            <LoginPage
              onBack={() => navigate('/auth')}
              onSuccess={handleLoginSuccess}
              onOfficialLogin={() => navigate('/register-official')}
            />
          } />
          <Route path="/register" element={
            <RegisterCitizen
              onBack={() => navigate('/auth')}
              onSuccess={handleRegisterSuccess}
            />
          } />
          <Route path="/register-official" element={
            <RegisterOfficial
              onBack={() => navigate('/login')}
              onSubmit={() => navigate('/')}
            />
          } />
          <Route path="/dashboard" element={
            <CitizenDashboard
              onReport={() => setIsFormOpen(true)}
            />
          } />
          <Route path="/contributors" element={
            <SocialContributors onBack={() => navigate('/dashboard')} />
          } />
          <Route path="/issue/:id" element={
            <IssueDetail />
          } />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* REUSABLE REPORTING MODAL */}
        {isFormOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20 dark:border-gray-800">
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
                <h3 className="font-black text-xl tracking-tight text-gray-900 dark:text-white">Report New Issue</h3>
                <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition">
                  <X size={24} className="dark:text-gray-400" />
                </button>
              </div>
              <form className="p-8 space-y-6">
                <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-[2rem] p-8 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800 hover:border-blue-400 dark:hover:border-blue-500 transition cursor-pointer group">
                  <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Camera size={32} />
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest">Click to upload photo or file</p>
                  <input type="file" className="hidden" />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 ml-1">Category</label>
                  <select className="w-full p-4 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-2xl focus:border-blue-600 dark:focus:border-blue-500 outline-none font-bold text-sm dark:text-gray-200">
                    <option>Roads / Potholes</option>
                    <option>Garbage / Sanitation</option>
                    <option>Electricity</option>
                    <option>Water Supply</option>
                    <option>Crime / Safety</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 px-1">
                  <input type="checkbox" id="community" className="w-5 h-5 rounded-md accent-blue-600" />
                  <label htmlFor="community" className="text-sm font-bold text-gray-600 dark:text-gray-400">Post to Community Feed</label>
                </div>

                <div className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-2xl flex items-center gap-3 border border-blue-100 dark:border-blue-900/30">
                  <MapPin className="text-blue-600 dark:text-blue-400" size={20} />
                  <p className="text-xs text-blue-700 dark:text-blue-300 font-black italic">Location detected: Sector 12, Noida</p>
                </div>
                <button
                  type="button"
                  onClick={() => { alert("Issue Reported Successfully!"); setIsFormOpen(false); }}
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-[0.98]"
                >
                  SUBMIT REPORT
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}

export default App;
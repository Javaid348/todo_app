import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import TodoFilter from '../components/TodoFilter';
import { ClipboardList, LogOut, Sun, Moon } from 'lucide-react';
import { logout, getMe } from '../features/auth/authSlice';
import { toast } from 'react-hot-toast';

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!user) {
      dispatch(getMe());
    }
  }, [dispatch, user]);

  const onLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen transition-all duration-500 overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass border-b border-white/10 px-4 py-3 sm:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="p-2.5 bg-gradient-to-br from-primary to-secondary rounded-2xl text-white shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300">
              <ClipboardList size={26} />
            </div>
            <span className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-400 hidden sm:inline-block">
              Task Master
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-3 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 rounded-2xl transition-all duration-300 group"
              title="Toggle Theme"
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? 
                <Moon size={22} className="text-slate-700 group-hover:rotate-12 transition-transform" /> : 
                <Sun size={22} className="text-yellow-400 group-hover:rotate-45 transition-transform" />
              }
            </button>
            
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar border-2 border-primary/20 hover:border-primary transition-all p-0.5">
                <div className="bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 text-slate-800 dark:text-white rounded-full w-10 flex items-center justify-center">
                  <span className="text-lg font-bold">{user?.name?.charAt(0).toUpperCase()}</span>
                </div>
              </label>
              <ul tabIndex={0} className="mt-4 z-[1] p-2 shadow-2xl menu menu-sm dropdown-content glass rounded-2xl w-56 border border-white/20 animate-fade-in">
                <li className="menu-title px-4 py-3 border-b border-white/10">
                  <span className="text-xs uppercase tracking-widest opacity-50">Signed in as</span>
                  <div className="text-sm font-bold truncate">{user?.name}</div>
                </li>
                <li className="mt-2">
                  <button onClick={onLogout} className="text-error hover:bg-error/10 py-3 rounded-xl gap-3">
                    <LogOut size={18} /> Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-6 animate-fade-in">
        <header className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl font-black mb-4 tracking-tight">
            Welcome, <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">{user?.name?.split(' ')[0]}!</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 font-medium max-w-lg mx-auto leading-relaxed">
            Manage your daily tasks with style. Stay organized and productive with Task Master.
          </p>
        </header>

        <section className="premium-card mb-12">
          <div className="flex flex-col gap-8">
            <TodoForm />
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
              </div>
              <div className="relative flex justify-center text-sm font-bold uppercase tracking-widest">
                <span className="px-4 bg-transparent backdrop-blur-xl text-slate-500">Your Workflow</span>
              </div>
            </div>

            <TodoFilter />
            <TodoList />
          </div>
        </section>

        <footer className="text-center pb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-500 text-xs font-bold uppercase tracking-widest border border-white/5">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            Secure Cloud Sync Active
          </div>
          <p className="mt-4 text-slate-400 text-xs">© 2026 Task Master Pro • Crafted for Excellence</p>
        </footer>
      </main>
    </div>
  );
};

export default Home;

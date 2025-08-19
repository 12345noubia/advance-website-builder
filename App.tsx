import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import AvatarPicker from './components/AvatarPicker';
import Dashboard from './components/Dashboard';
import WebsiteBuilder from './components/WebsiteBuilder';
import HelpSection from './components/HelpSection';

type Page = 'landing' | 'auth' | 'avatar-picker' | 'dashboard' | 'builder' | 'help';

interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
}

interface Project {
  id: string;
  name: string;
  template: string;
  lastModified: string;
  thumbnail: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleAvatarSelected = (avatar: string) => {
    if (user) {
      setUser({ ...user, avatar });
      setCurrentPage('dashboard');
    }
  };

  const handleProjectSelect = (project: Project) => {
    setCurrentProject(project);
    setCurrentPage('builder');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentProject(null);
    setCurrentPage('landing');
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      <AnimatePresence mode="wait">
        {currentPage === 'landing' && (
          <motion.div
            key="landing"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <LandingPage 
              onNavigateToAuth={() => setCurrentPage('auth')}
              onNavigateToHelp={() => setCurrentPage('help')}
            />
          </motion.div>
        )}

        {currentPage === 'auth' && (
          <motion.div
            key="auth"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AuthPage 
              onLogin={handleLogin}
              onNavigateToAvatarPicker={() => setCurrentPage('avatar-picker')}
              onBack={() => setCurrentPage('landing')}
            />
          </motion.div>
        )}

        {currentPage === 'avatar-picker' && (
          <motion.div
            key="avatar-picker"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AvatarPicker 
              onAvatarSelected={handleAvatarSelected}
              onBack={() => setCurrentPage('auth')}
            />
          </motion.div>
        )}

        {currentPage === 'dashboard' && user && (
          <motion.div
            key="dashboard"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Dashboard 
              user={user}
              onProjectSelect={handleProjectSelect}
              onLogout={handleLogout}
              onNavigateToHelp={() => setCurrentPage('help')}
              darkMode={darkMode}
              onToggleDarkMode={() => setDarkMode(!darkMode)}
            />
          </motion.div>
        )}

        {currentPage === 'builder' && user && currentProject && (
          <motion.div
            key="builder"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <WebsiteBuilder 
              user={user}
              project={currentProject}
              onBack={() => setCurrentPage('dashboard')}
              onLogout={handleLogout}
              darkMode={darkMode}
              onToggleDarkMode={() => setDarkMode(!darkMode)}
            />
          </motion.div>
        )}

        {currentPage === 'help' && (
          <motion.div
            key="help"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <HelpSection 
              onBack={() => user ? setCurrentPage('dashboard') : setCurrentPage('landing')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { AboutPage } from './components/AboutPage';
import { Dashboard } from './components/Dashboard';
import { NaiveLevel } from './components/levels/NaiveLevel';
import { BeginnerLevel } from './components/levels/BeginnerLevel';
import { IntermediateLevel } from './components/levels/IntermediateLevel';
import { AdvancedLevel } from './components/levels/AdvancedLevel';
import { UserProfile } from './components/UserProfile';
import { AdminSubmissions } from './components/AdminSubmissions';
import { User, SkillLevel } from './types/user';
import { storage } from './utils/storage';
import { Toaster } from './components/ui/sonner';

type Page = 'login' | 'about' | 'dashboard' | 'naive' | 'beginner' | 'intermediate' | 'advanced' | 'profile' | 'submissions';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [user, setUser] = useState<User | null>(null);

  // Load user from storage on mount
  useEffect(() => {
    const savedUser = storage.getUser();
    if (savedUser) {
      // Update streak
      const updatedUser = storage.updateStreak(savedUser);
      setUser(updatedUser);
      storage.saveUser(updatedUser);
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = (newUser: User) => {
    const updatedUser = storage.updateStreak(newUser);
    setUser(updatedUser);
    storage.saveUser(updatedUser);
    setCurrentPage('about');
  };

  const handleUpdateUser = (updatedUser: User) => {
    const userWithStreak = storage.updateStreak(updatedUser);
    setUser(userWithStreak);
    storage.saveUser(userWithStreak);
  };

  const handleLogout = () => {
    storage.clearUser();
    setUser(null);
    setCurrentPage('login');
  };

  const handleSelectLevel = (level: SkillLevel) => {
    setCurrentPage(level);
  };

  if (!user && currentPage !== 'login') {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <>
      {currentPage === 'login' && <LoginPage onLogin={handleLogin} />}
      
      {currentPage === 'about' && (
        <AboutPage onContinue={() => setCurrentPage('dashboard')} />
      )}
      
      {currentPage === 'dashboard' && user && (
        <Dashboard
          user={user}
          onSelectLevel={handleSelectLevel}
          onViewProfile={() => setCurrentPage('profile')}
          onViewSubmissions={() => setCurrentPage('submissions')}
          onLogout={handleLogout}
        />
      )}
      
      {currentPage === 'naive' && user && (
        <NaiveLevel
          user={user}
          onUpdateUser={handleUpdateUser}
          onBack={() => setCurrentPage('dashboard')}
        />
      )}
      
      {currentPage === 'beginner' && user && (
        <BeginnerLevel
          user={user}
          onUpdateUser={handleUpdateUser}
          onBack={() => setCurrentPage('dashboard')}
        />
      )}
      
      {currentPage === 'intermediate' && user && (
        <IntermediateLevel
          user={user}
          onUpdateUser={handleUpdateUser}
          onBack={() => setCurrentPage('dashboard')}
        />
      )}
      
      {currentPage === 'advanced' && user && (
        <AdvancedLevel
          user={user}
          onUpdateUser={handleUpdateUser}
          onBack={() => setCurrentPage('dashboard')}
        />
      )}
      
      {currentPage === 'profile' && user && (
        <UserProfile
          user={user}
          onUpdateUser={handleUpdateUser}
          onBack={() => setCurrentPage('dashboard')}
        />
      )}

      {currentPage === 'submissions' && user && (
        <AdminSubmissions onBack={() => setCurrentPage('dashboard')} />
      )}
      
      <Toaster />
    </>
  );
}

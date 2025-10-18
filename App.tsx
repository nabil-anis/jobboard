import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import JobListings from './components/JobListings';
import RecruiterDashboard from './components/RecruiterDashboard';
import StudentDashboard from './components/StudentDashboard';
import { useAuth } from './hooks/useAuth';

type ActiveView = 'listings' | 'dashboard';

const App: React.FC = () => {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState<ActiveView>('listings');

  useEffect(() => {
    // When user logs in or out, decide the default view
    if (user) {
      setActiveView('dashboard'); // Default to dashboard for any logged in user
    } else {
      setActiveView('listings'); // Default to listings for guests
    }
  }, [user]);

  const renderContent = () => {
    if (!user) {
      return <JobListings />;
    }

    if (activeView === 'listings') {
      return <JobListings />;
    }

    if (activeView === 'dashboard') {
      if (user.role === 'recruiter') {
        return <RecruiterDashboard />;
      }
      if (user.role === 'student') {
        return <StudentDashboard />;
      }
    }
    
    // Fallback to job listings
    return <JobListings />;
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header activeView={activeView} setActiveView={setActiveView} />
      <main className="container mx-auto p-4 md:p-8">
        {renderContent()}
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>&copy; 2024 Gemini Job Board. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;

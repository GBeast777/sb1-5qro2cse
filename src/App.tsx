import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import ReportSubmission from './components/ReportSubmission';
import PredictiveAnalytics from './components/PredictiveAnalytics';
import InteractiveMap from './components/InteractiveMap';
import SocialMediaFeed from './components/SocialMediaFeed';
import ThreatConfidence from './components/ThreatConfidence';
import UserAuth from './components/UserAuth';
import Navigation from './components/Navigation';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <LandingPage onNavigate={setCurrentView} />;
      case 'dashboard':
        return <Dashboard />;
      case 'report':
        return <ReportSubmission />;
      case 'map':
        return <InteractiveMap />;
      case 'social':
        return <SocialMediaFeed />;
      case 'threat':
        return <ThreatConfidence />;
      case 'analytics':
        return <PredictiveAnalytics />;
      case 'register':
      case 'login':
        return <UserAuth onNavigate={setCurrentView} />;
      case 'about':
        return (
          <div className="min-h-screen bg-slate-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">About Poseidon AI</h1>
                <p className="text-gray-600 mb-4">
                  Poseidon AI is a comprehensive ocean hazard monitoring platform that combines community reporting, 
                  AI analysis, and real-time data to protect coastal communities worldwide.
                </p>
                <p className="text-gray-600">
                  Our mission is to provide early warning systems that save lives and protect property through 
                  innovative technology and community engagement.
                </p>
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="min-h-screen bg-slate-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Settings</h1>
                <p className="text-gray-600">Platform configuration and preferences will be available here.</p>
              </div>
            </div>
          </div>
        );
      default:
        return <LandingPage onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {currentView !== 'home' && currentView !== 'register' && currentView !== 'login' && (
        <Navigation currentView={currentView} setCurrentView={setCurrentView} />
      )}
      {renderCurrentView()}
    </div>
  );
}

export default App;
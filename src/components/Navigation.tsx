import React from 'react';
import { Waves, BarChart3, FileText, Settings, Home, Map, MessageSquare, Target, User } from 'lucide-react';

interface NavigationProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: <Home className="h-5 w-5" /> },
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 className="h-5 w-5" /> },
    { id: 'report', label: 'Submit Report', icon: <FileText className="h-5 w-5" /> },
    { id: 'map', label: 'Live Map', icon: <Map className="h-5 w-5" /> },
    { id: 'social', label: 'Social Intel', icon: <MessageSquare className="h-5 w-5" /> },
    { id: 'threat', label: 'Threat Score', icon: <Target className="h-5 w-5" /> },
    { id: 'analytics', label: 'Analytics', icon: <Settings className="h-5 w-5" /> }
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Waves className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-semibold text-gray-900">Poseidon AI</span>
            </div>
            <div className="flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1 ${
                    currentView === item.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center">
            <button
              onClick={() => setCurrentView('register')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1"
            >
              <User className="h-4 w-4" />
              <span>Sign In</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
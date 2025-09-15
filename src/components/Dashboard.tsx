import React, { useState, useEffect } from 'react';
import { Waves, AlertTriangle, Users, Activity, Zap, MapPin, Clock, TrendingUp } from 'lucide-react';

interface HazardReport {
  id: string;
  type: 'tsunami' | 'storm_surge' | 'high_waves' | 'abnormal_behavior';
  location: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  source: 'crowdsourced' | 'sensor' | 'social_media';
  description: string;
  coordinates: { lat: number; lng: number };
}

interface SocialMediaAlert {
  id: string;
  platform: string;
  content: string;
  location: string;
  timestamp: string;
  confidence: number;
}

const Dashboard: React.FC = () => {
  const [activeHazards, setActiveHazards] = useState<HazardReport[]>([
    {
      id: '1',
      type: 'high_waves',
      location: 'Santa Monica Bay',
      severity: 'high',
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
      source: 'sensor',
      description: 'Wave heights exceeding 4.5 meters detected',
      coordinates: { lat: 34.0194, lng: -118.4912 }
    },
    {
      id: '2',
      type: 'storm_surge',
      location: 'Miami Beach',
      severity: 'medium',
      timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
      source: 'crowdsourced',
      description: 'Unusual water level rise reported by local observers',
      coordinates: { lat: 25.7617, lng: -80.1918 }
    },
    {
      id: '3',
      type: 'abnormal_behavior',
      location: 'Monterey Bay',
      severity: 'low',
      timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
      source: 'social_media',
      description: 'Marine wildlife exhibiting unusual patterns',
      coordinates: { lat: 36.6002, lng: -121.8947 }
    }
  ]);

  const [socialAlerts, setSocialAlerts] = useState<SocialMediaAlert[]>([
    {
      id: '1',
      platform: 'Twitter',
      content: 'Large waves hitting the pier in Huntington Beach #tsunami #waves',
      location: 'Huntington Beach, CA',
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
      confidence: 0.78
    },
    {
      id: '2',
      platform: 'Instagram',
      content: 'Water levels rising fast at the marina - never seen this before',
      location: 'Marina del Rey, CA',
      timestamp: new Date(Date.now() - 12 * 60000).toISOString(),
      confidence: 0.65
    }
  ]);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-orange-500 text-white';
      case 'low': return 'bg-yellow-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getHazardIcon = (type: string) => {
    switch (type) {
      case 'tsunami': return <Waves className="h-5 w-5" />;
      case 'storm_surge': return <Activity className="h-5 w-5" />;
      case 'high_waves': return <TrendingUp className="h-5 w-5" />;
      case 'abnormal_behavior': return <AlertTriangle className="h-5 w-5" />;
      default: return <Waves className="h-5 w-5" />;
    }
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'crowdsourced': return <Users className="h-4 w-4" />;
      case 'sensor': return <Activity className="h-4 w-4" />;
      case 'social_media': return <Zap className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-blue-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Waves className="h-8 w-8 text-blue-300" />
              <div>
                <h1 className="text-xl font-bold">Poseidon AI</h1>
                <p className="text-xs text-blue-200">Ocean Hazard Monitoring Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm font-medium">{currentTime.toLocaleTimeString()}</p>
                <p className="text-xs text-blue-200">{currentTime.toLocaleDateString()}</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">System Online</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Hazards</p>
                <p className="text-2xl font-bold text-gray-900">{activeHazards.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Community Reports</p>
                <p className="text-2xl font-bold text-gray-900">127</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Social Media Alerts</p>
                <p className="text-2xl font-bold text-gray-900">{socialAlerts.length}</p>
              </div>
              <Zap className="h-8 w-8 text-purple-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Sensor Network</p>
                <p className="text-2xl font-bold text-gray-900">89%</p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Hazards */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Active Ocean Hazards</h2>
                <p className="text-sm text-gray-600">Real-time monitoring and alerts</p>
              </div>
              <div className="divide-y divide-gray-200">
                {activeHazards.map((hazard) => (
                  <div key={hazard.id} className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${getSeverityColor(hazard.severity)}`}>
                          {getHazardIcon(hazard.type)}
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-gray-900 capitalize">
                            {hazard.type.replace('_', ' ')}
                          </h3>
                          <p className="text-xs text-gray-500 flex items-center mt-1">
                            <MapPin className="h-3 w-3 mr-1" />
                            {hazard.location}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(hazard.severity)}`}>
                          {hazard.severity.toUpperCase()}
                        </span>
                        <p className="text-xs text-gray-500 mt-1 flex items-center justify-end">
                          <Clock className="h-3 w-3 mr-1" />
                          {formatTimeAgo(hazard.timestamp)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm text-gray-700">{hazard.description}</p>
                      <div className="flex items-center mt-2 space-x-4">
                        <div className="flex items-center text-xs text-gray-500">
                          {getSourceIcon(hazard.source)}
                          <span className="ml-1 capitalize">{hazard.source.replace('_', ' ')}</span>
                        </div>
                        <div className="text-xs text-gray-500">
                          Coordinates: {hazard.coordinates.lat.toFixed(4)}, {hazard.coordinates.lng.toFixed(4)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Social Media Intelligence */}
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Social Media Intelligence</h2>
                <p className="text-sm text-gray-600">AI-powered early detection</p>
              </div>
              <div className="divide-y divide-gray-200">
                {socialAlerts.map((alert) => (
                  <div key={alert.id} className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800">
                        {alert.platform}
                      </span>
                      <span className="text-xs text-gray-500">{formatTimeAgo(alert.timestamp)}</span>
                    </div>
                    <p className="text-sm text-gray-800 mb-2">{alert.content}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {alert.location}
                      </div>
                      <div className="flex items-center">
                        <div className={`h-2 w-2 rounded-full mr-1 ${alert.confidence > 0.7 ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                        {Math.round(alert.confidence * 100)}% confidence
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-6 space-y-3">
                <button className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200">
                  Issue Emergency Alert
                </button>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200">
                  Submit Field Report
                </button>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200">
                  View Predictive Models
                </button>
                <button className="w-full bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200">
                  Export Data
                </button>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">System Status</h2>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Ocean Sensors</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm font-medium text-green-600">Online</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">AI Analysis</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm font-medium text-green-600">Active</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Alert System</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-yellow-500 rounded-full mr-2"></div>
                      <span className="text-sm font-medium text-yellow-600">Testing</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Data Backup</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm font-medium text-green-600">Synced</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
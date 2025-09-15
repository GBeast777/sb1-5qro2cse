import React, { useState, useEffect } from 'react';
import { AlertTriangle, TrendingUp, Activity, Target, Clock, MapPin, Users } from 'lucide-react';

interface ThreatAlert {
  id: string;
  location: string;
  hazardType: string;
  confidenceScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  reportCount: number;
  lastUpdated: string;
  factors: string[];
  estimatedImpact: string;
  timeToImpact: string;
}

const ThreatConfidence: React.FC = () => {
  const [alerts, setAlerts] = useState<ThreatAlert[]>([]);
  const [overallThreatLevel, setOverallThreatLevel] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');

  const mockAlerts: ThreatAlert[] = [
    {
      id: '1',
      location: 'Northern California Coast',
      hazardType: 'High Waves',
      confidenceScore: 0.89,
      riskLevel: 'high',
      reportCount: 15,
      lastUpdated: '2 minutes ago',
      factors: ['Multiple citizen reports', 'Oceanographic data', 'Weather patterns'],
      estimatedImpact: 'Coastal flooding, dangerous surf conditions',
      timeToImpact: '2-4 hours'
    },
    {
      id: '2',
      location: 'Miami-Dade County',
      hazardType: 'Storm Surge',
      confidenceScore: 0.67,
      riskLevel: 'medium',
      reportCount: 8,
      lastUpdated: '5 minutes ago',
      factors: ['Social media mentions', 'Tidal data anomaly'],
      estimatedImpact: 'Minor coastal flooding',
      timeToImpact: '6-8 hours'
    },
    {
      id: '3',
      location: 'Puget Sound Region',
      hazardType: 'Tsunami Risk',
      confidenceScore: 0.94,
      riskLevel: 'critical',
      reportCount: 23,
      lastUpdated: '1 minute ago',
      factors: ['Seismic activity', 'Multiple verified reports', 'Historical patterns'],
      estimatedImpact: 'Severe coastal inundation, evacuation recommended',
      timeToImpact: '30-60 minutes'
    }
  ];

  useEffect(() => {
    setAlerts(mockAlerts);
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      setAlerts(prev => prev.map(alert => ({
        ...alert,
        confidenceScore: Math.min(0.99, alert.confidenceScore + (Math.random() - 0.5) * 0.05),
        reportCount: alert.reportCount + Math.floor(Math.random() * 3),
        lastUpdated: 'Just now'
      })));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getConfidenceColor = (score: number) => {
    if (score >= 0.8) return 'text-red-600 bg-red-100 border-red-200';
    if (score >= 0.6) return 'text-orange-600 bg-orange-100 border-orange-200';
    if (score >= 0.4) return 'text-yellow-600 bg-yellow-100 border-yellow-200';
    return 'text-green-600 bg-green-100 border-green-200';
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-orange-600 text-white';
      case 'medium': return 'bg-yellow-600 text-white';
      case 'low': return 'bg-green-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  const getOverallThreatColor = (level: string) => {
    switch (level) {
      case 'critical': return 'from-red-500 to-red-600';
      case 'high': return 'from-orange-500 to-orange-600';
      case 'medium': return 'from-yellow-500 to-yellow-600';
      case 'low': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Threat Confidence Dashboard</h1>
          <p className="text-gray-600">AI-powered threat assessment and confidence scoring</p>
        </div>

        {/* Overall Threat Level */}
        <div className={`bg-gradient-to-r ${getOverallThreatColor(overallThreatLevel)} rounded-lg shadow-lg mb-8`}>
          <div className="p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Overall Threat Level</h2>
                <p className="text-lg opacity-90 capitalize">{overallThreatLevel} Risk</p>
                <p className="text-sm opacity-75 mt-2">
                  Based on {alerts.length} active threat assessments
                </p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold mb-2">
                  {Math.round(alerts.reduce((sum, alert) => sum + alert.confidenceScore, 0) / alerts.length * 100)}%
                </div>
                <p className="text-sm opacity-75">Average Confidence</p>
              </div>
            </div>
          </div>
        </div>

        {/* Active Threat Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {alerts.map((alert) => (
            <div key={alert.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2 text-orange-600" />
                      {alert.hazardType}
                    </h3>
                    <p className="text-gray-600 flex items-center mt-1">
                      <MapPin className="h-4 w-4 mr-1" />
                      {alert.location}
                    </p>
                  </div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelColor(alert.riskLevel)}`}>
                    {alert.riskLevel.toUpperCase()}
                  </span>
                </div>

                {/* Confidence Score */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Threat Confidence Score</span>
                    <span className="text-lg font-bold text-gray-900">
                      {Math.round(alert.confidenceScore * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${
                        alert.confidenceScore >= 0.8 ? 'bg-red-500' :
                        alert.confidenceScore >= 0.6 ? 'bg-orange-500' :
                        alert.confidenceScore >= 0.4 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${alert.confidenceScore * 100}%` }}
                    ></div>
                  </div>
                  <div className={`mt-2 p-3 rounded-lg border ${getConfidenceColor(alert.confidenceScore)}`}>
                    <p className="text-sm font-medium">
                      {alert.confidenceScore >= 0.8 ? 'High Confidence - Immediate Action Recommended' :
                       alert.confidenceScore >= 0.6 ? 'Medium Confidence - Monitor Closely' :
                       alert.confidenceScore >= 0.4 ? 'Low-Medium Confidence - Stay Alert' :
                       'Low Confidence - Preliminary Assessment'}
                    </p>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-center mb-1">
                      <Users className="h-4 w-4 text-blue-600 mr-1" />
                      <span className="text-lg font-bold text-gray-900">{alert.reportCount}</span>
                    </div>
                    <p className="text-xs text-gray-600">Reports</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-center mb-1">
                      <Clock className="h-4 w-4 text-orange-600 mr-1" />
                      <span className="text-sm font-bold text-gray-900">{alert.timeToImpact}</span>
                    </div>
                    <p className="text-xs text-gray-600">Est. Impact</p>
                  </div>
                </div>

                {/* Contributing Factors */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Contributing Factors:</h4>
                  <div className="flex flex-wrap gap-2">
                    {alert.factors.map((factor, index) => (
                      <span 
                        key={index}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {factor}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Estimated Impact */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-1">Estimated Impact:</h4>
                  <p className="text-sm text-gray-700">{alert.estimatedImpact}</p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center text-xs text-gray-500">
                    <Activity className="h-3 w-3 mr-1" />
                    Updated {alert.lastUpdated}
                  </div>
                  <div className="flex space-x-2">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors duration-200">
                      View Details
                    </button>
                    <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors duration-200">
                      Issue Alert
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Confidence Scoring Methodology */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Target className="h-5 w-5 mr-2 text-purple-600" />
              How Threat Confidence Scoring Works
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900 mb-2">Community Reports</h3>
                <p className="text-sm text-gray-600">Crowdsourced observations and eyewitness accounts</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Activity className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-medium text-gray-900 mb-2">Sensor Data</h3>
                <p className="text-sm text-gray-600">Real-time oceanographic and seismic measurements</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-medium text-gray-900 mb-2">AI Analysis</h3>
                <p className="text-sm text-gray-600">Machine learning pattern recognition and prediction</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-medium text-gray-900 mb-2">Historical Data</h3>
                <p className="text-sm text-gray-600">Past event patterns and seasonal trends</p>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Confidence Score Ranges:</h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <span><strong>80-100%:</strong> High confidence, immediate action</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                  <span><strong>60-79%:</strong> Medium confidence, close monitoring</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                  <span><strong>40-59%:</strong> Low-medium, stay alert</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span><strong>0-39%:</strong> Low confidence, preliminary</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatConfidence;
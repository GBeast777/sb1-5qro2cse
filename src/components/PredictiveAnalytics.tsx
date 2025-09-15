import React, { useState } from 'react';
import { TrendingUp, BarChart3, AlertTriangle, Clock, Target, Activity } from 'lucide-react';

interface RiskAssessment {
  location: string;
  hazardType: string;
  probability: number;
  timeframe: string;
  confidence: number;
  factors: string[];
}

const PredictiveAnalytics: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const timeframes = [
    { value: '6h', label: '6 Hours' },
    { value: '24h', label: '24 Hours' },
    { value: '72h', label: '3 Days' },
    { value: '7d', label: '7 Days' }
  ];

  const regions = [
    { value: 'all', label: 'All Regions' },
    { value: 'west-coast', label: 'West Coast' },
    { value: 'east-coast', label: 'East Coast' },
    { value: 'gulf', label: 'Gulf Coast' },
    { value: 'great-lakes', label: 'Great Lakes' }
  ];

  const riskAssessments: RiskAssessment[] = [
    {
      location: 'Northern California',
      hazardType: 'High Waves',
      probability: 0.78,
      timeframe: '12-18 hours',
      confidence: 0.85,
      factors: ['Storm system approaching', 'Seasonal patterns', 'Ocean temperature anomaly']
    },
    {
      location: 'Florida Keys',
      hazardType: 'Storm Surge',
      probability: 0.45,
      timeframe: '2-3 days',
      confidence: 0.72,
      factors: ['Low pressure system', 'Tidal conditions', 'Historical data']
    },
    {
      location: 'Puget Sound',
      hazardType: 'Abnormal Behavior',
      probability: 0.32,
      timeframe: '6-12 hours',
      confidence: 0.68,
      factors: ['Seismic activity', 'Marine ecosystem indicators']
    }
  ];

  const modelMetrics = [
    { name: 'Tsunami Detection', accuracy: 94.2, lastTrained: '2 hours ago', status: 'active' },
    { name: 'Wave Height Prediction', accuracy: 89.7, lastTrained: '6 hours ago', status: 'active' },
    { name: 'Storm Surge Forecast', accuracy: 91.3, lastTrained: '1 hour ago', status: 'active' },
    { name: 'Anomaly Detection', accuracy: 87.1, lastTrained: '4 hours ago', status: 'training' }
  ];

  const getProbabilityColor = (probability: number) => {
    if (probability >= 0.7) return 'text-red-600 bg-red-100';
    if (probability >= 0.5) return 'text-orange-600 bg-orange-100';
    if (probability >= 0.3) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Predictive Analytics</h1>
          <p className="text-gray-600">AI-powered ocean hazard prediction and risk assessment</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Prediction Timeframe</label>
              <select 
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {timeframes.map(tf => (
                  <option key={tf.value} value={tf.value}>{tf.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Geographic Region</label>
              <select 
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {regions.map(region => (
                  <option key={region.value} value={region.value}>{region.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Risk Assessments */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Target className="h-5 w-5 mr-2 text-blue-600" />
                  Risk Assessment & Predictions
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  AI-generated hazard probability forecasts for the next {timeframes.find(tf => tf.value === selectedTimeframe)?.label}
                </p>
              </div>
              <div className="divide-y divide-gray-200">
                {riskAssessments.map((assessment, index) => (
                  <div key={index} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{assessment.location}</h3>
                        <p className="text-sm text-gray-600">{assessment.hazardType}</p>
                      </div>
                      <div className="text-right">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getProbabilityColor(assessment.probability)}`}>
                          {Math.round(assessment.probability * 100)}% Risk
                        </div>
                        <p className="text-xs text-gray-500 mt-1 flex items-center justify-end">
                          <Clock className="h-3 w-3 mr-1" />
                          {assessment.timeframe}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-700">Probability</span>
                        <span className="text-sm font-medium">{Math.round(assessment.probability * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            assessment.probability >= 0.7 ? 'bg-red-500' :
                            assessment.probability >= 0.5 ? 'bg-orange-500' :
                            assessment.probability >= 0.3 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${assessment.probability * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-700">Model Confidence</span>
                        <span className={`text-sm font-medium ${getConfidenceColor(assessment.confidence)}`}>
                          {Math.round(assessment.confidence * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            assessment.confidence >= 0.8 ? 'bg-green-500' :
                            assessment.confidence >= 0.6 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${assessment.confidence * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Contributing Factors:</h4>
                      <div className="flex flex-wrap gap-2">
                        {assessment.factors.map((factor, factorIndex) => (
                          <span 
                            key={factorIndex}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {factor}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Model Performance */}
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-purple-600" />
                  Model Performance
                </h2>
              </div>
              <div className="p-6 space-y-4">
                {modelMetrics.map((model, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-gray-900">{model.name}</h3>
                      <div className={`flex items-center ${
                        model.status === 'active' ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        <div className={`h-2 w-2 rounded-full mr-1 ${
                          model.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                        }`}></div>
                        <span className="text-xs capitalize">{model.status}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-600">Accuracy</span>
                      <span className="text-sm font-medium text-gray-900">{model.accuracy}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2">
                      <div 
                        className="bg-blue-500 h-1.5 rounded-full" 
                        style={{ width: `${model.accuracy}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500">Last trained: {model.lastTrained}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Data Sources */}
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-green-600" />
                  Data Sources
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Ocean Buoys</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-900">342 active</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Satellite Data</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-900">Real-time</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Weather Stations</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-900">1,247 feeds</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Seismic Networks</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-900">89 stations</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Social Media</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-yellow-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-900">Processing</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Historical Records</span>
                    <div className="flex items-center">
                      <div className="h-2 w-2 bg-blue-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-900">50+ years</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Alert Thresholds */}
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-orange-600" />
                  Alert Thresholds
                </h2>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Tsunami Warning</span>
                  <span className="text-sm font-medium text-red-600">&gt; 85%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">High Wave Alert</span>
                  <span className="text-sm font-medium text-orange-600">&gt; 70%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Storm Surge Watch</span>
                  <span className="text-sm font-medium text-yellow-600">&gt; 60%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Anomaly Detection</span>
                  <span className="text-sm font-medium text-blue-600">&gt; 50%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveAnalytics;
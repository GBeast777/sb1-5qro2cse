import React, { useState } from 'react';
import { MapPin, AlertTriangle, Waves, Activity, TrendingUp, Clock, Users, Camera } from 'lucide-react';

interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  type: 'tsunami' | 'storm_surge' | 'high_waves' | 'abnormal_behavior';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  verified: boolean;
  reports: number;
}

const InteractiveMap: React.FC = () => {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [mapView, setMapView] = useState<'satellite' | 'terrain' | 'street'>('satellite');

  const mockMarkers: MapMarker[] = [
    {
      id: '1',
      lat: 34.0194,
      lng: -118.4912,
      type: 'high_waves',
      severity: 'high',
      title: 'High Waves - Santa Monica',
      description: 'Wave heights exceeding 4.5 meters observed',
      timestamp: '15 minutes ago',
      verified: true,
      reports: 12
    },
    {
      id: '2',
      lat: 25.7617,
      lng: -80.1918,
      type: 'storm_surge',
      severity: 'medium',
      title: 'Storm Surge - Miami Beach',
      description: 'Unusual water level rise reported',
      timestamp: '45 minutes ago',
      verified: false,
      reports: 3
    },
    {
      id: '3',
      lat: 36.6002,
      lng: -121.8947,
      type: 'abnormal_behavior',
      severity: 'low',
      title: 'Marine Life Anomaly - Monterey',
      description: 'Unusual marine wildlife behavior patterns',
      timestamp: '2 hours ago',
      verified: true,
      reports: 7
    },
    {
      id: '4',
      lat: 47.6062,
      lng: -122.3321,
      type: 'tsunami',
      severity: 'critical',
      title: 'Tsunami Warning - Seattle',
      description: 'Seismic activity detected offshore',
      timestamp: '5 minutes ago',
      verified: true,
      reports: 28
    }
  ];

  const getMarkerColor = (severity: string, verified: boolean) => {
    const baseColors = {
      critical: verified ? 'bg-red-600' : 'bg-red-400',
      high: verified ? 'bg-orange-600' : 'bg-orange-400',
      medium: verified ? 'bg-yellow-600' : 'bg-yellow-400',
      low: verified ? 'bg-green-600' : 'bg-green-400'
    };
    return baseColors[severity as keyof typeof baseColors] || 'bg-gray-600';
  };

  const getHazardIcon = (type: string) => {
    switch (type) {
      case 'tsunami': return <Waves className="h-4 w-4" />;
      case 'storm_surge': return <Activity className="h-4 w-4" />;
      case 'high_waves': return <TrendingUp className="h-4 w-4" />;
      case 'abnormal_behavior': return <AlertTriangle className="h-4 w-4" />;
      default: return <Waves className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Live Ocean Hazard Map</h1>
          <p className="text-gray-600">Real-time monitoring of ocean hazards and community reports</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Map Controls */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Controls</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Map View</label>
                  <select 
                    value={mapView}
                    onChange={(e) => setMapView(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="satellite">Satellite</option>
                    <option value="terrain">Terrain</option>
                    <option value="street">Street</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Severity</label>
                  <div className="space-y-2">
                    {['critical', 'high', 'medium', 'low'].map(severity => (
                      <label key={severity} className="flex items-center">
                        <input type="checkbox" defaultChecked className="mr-2" />
                        <span className={`w-3 h-3 rounded-full mr-2 ${getMarkerColor(severity, true)}`}></span>
                        <span className="text-sm capitalize">{severity}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Show Only</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="mr-2" />
                      <span className="text-sm">Verified Reports</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="mr-2" />
                      <span className="text-sm">Unverified Reports</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="mr-2" />
                      <span className="text-sm">Last 24 Hours</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Legend</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-600 rounded-full mr-3"></div>
                  <span className="text-sm">Critical - Verified</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-400 rounded-full mr-3"></div>
                  <span className="text-sm">Critical - Unverified</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-orange-600 rounded-full mr-3"></div>
                  <span className="text-sm">High Risk - Verified</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-600 rounded-full mr-3"></div>
                  <span className="text-sm">Medium Risk</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-600 rounded-full mr-3"></div>
                  <span className="text-sm">Low Risk</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-96 bg-gradient-to-br from-blue-100 to-blue-200 relative">
                {/* Mock Map Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 opacity-20"></div>
                
                {/* Map Markers */}
                {mockMarkers.map((marker) => (
                  <div
                    key={marker.id}
                    className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${((marker.lng + 180) / 360) * 100}%`,
                      top: `${((90 - marker.lat) / 180) * 100}%`
                    }}
                    onClick={() => setSelectedMarker(marker)}
                  >
                    <div className={`w-8 h-8 rounded-full ${getMarkerColor(marker.severity, marker.verified)} flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-200`}>
                      {getHazardIcon(marker.type)}
                    </div>
                    {marker.severity === 'critical' && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    )}
                  </div>
                ))}

                {/* Map Overlay Info */}
                <div className="absolute top-4 left-4 bg-white bg-opacity-90 rounded-lg p-3">
                  <div className="text-sm font-medium text-gray-900">Active Hazards: {mockMarkers.length}</div>
                  <div className="text-xs text-gray-600">Last updated: 2 minutes ago</div>
                </div>

                <div className="absolute bottom-4 right-4 bg-white bg-opacity-90 rounded-lg p-2">
                  <div className="text-xs text-gray-600">Map View: {mapView}</div>
                </div>
              </div>

              {/* Selected Marker Details */}
              {selectedMarker && (
                <div className="p-6 border-t border-gray-200">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                        {getHazardIcon(selectedMarker.type)}
                        <span className="ml-2">{selectedMarker.title}</span>
                        {selectedMarker.verified && (
                          <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Verified
                          </span>
                        )}
                      </h3>
                      <p className="text-gray-600 mt-1">{selectedMarker.description}</p>
                    </div>
                    <button 
                      onClick={() => setSelectedMarker(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      {selectedMarker.timestamp}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      {selectedMarker.reports} reports
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {selectedMarker.lat.toFixed(4)}, {selectedMarker.lng.toFixed(4)}
                    </div>
                  </div>

                  <div className="mt-4 flex space-x-3">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                      View Details
                    </button>
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                      Add Report
                    </button>
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center">
                      <Camera className="h-4 w-4 mr-1" />
                      Photos
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <div className="mt-6 bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Recent Map Activity</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {mockMarkers.slice(0, 3).map((marker) => (
                  <div key={marker.id} className="p-4 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedMarker(marker)}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-3 ${getMarkerColor(marker.severity, marker.verified)}`}></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{marker.title}</p>
                          <p className="text-xs text-gray-500">{marker.timestamp} • {marker.reports} reports</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {marker.verified && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Verified
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;
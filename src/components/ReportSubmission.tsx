import React, { useState } from 'react';
import { MapPin, Camera, Send, AlertTriangle, Waves, Activity, TrendingUp } from 'lucide-react';

interface ReportFormData {
  hazardType: 'tsunami' | 'storm_surge' | 'high_waves' | 'abnormal_behavior' | '';
  location: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical' | '';
  coordinates: string;
  contactInfo: string;
}

const ReportSubmission: React.FC = () => {
  const [formData, setFormData] = useState<ReportFormData>({
    hazardType: '',
    location: '',
    description: '',
    severity: '',
    coordinates: '',
    contactInfo: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const hazardTypes = [
    { value: 'tsunami', label: 'Tsunami Warning', icon: <Waves className="h-5 w-5" />, color: 'text-red-600' },
    { value: 'storm_surge', label: 'Storm Surge', icon: <Activity className="h-5 w-5" />, color: 'text-orange-600' },
    { value: 'high_waves', label: 'High Waves', icon: <TrendingUp className="h-5 w-5" />, color: 'text-blue-600' },
    { value: 'abnormal_behavior', label: 'Abnormal Sea Behavior', icon: <AlertTriangle className="h-5 w-5" />, color: 'text-yellow-600' }
  ];

  const severityLevels = [
    { value: 'low', label: 'Low Risk', color: 'bg-green-100 text-green-800' },
    { value: 'medium', label: 'Medium Risk', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'high', label: 'High Risk', color: 'bg-orange-100 text-orange-800' },
    { value: 'critical', label: 'Critical', color: 'bg-red-100 text-red-800' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleInputChange = (field: keyof ReportFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setFormData(prev => ({ 
            ...prev, 
            coordinates: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}` 
          }));
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
              <Send className="h-6 w-6 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Report Submitted Successfully</h2>
            <p className="text-gray-600 mb-6">
              Thank you for your report. Our team will verify and process this information immediately.
              You will receive updates via the contact information provided.
            </p>
            <button 
              onClick={() => {setSubmitted(false); setFormData({
                hazardType: '', location: '', description: '', severity: '', coordinates: '', contactInfo: ''
              });}}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-xl font-semibold text-gray-900">Submit Ocean Hazard Report</h1>
            <p className="text-sm text-gray-600 mt-1">Help protect your community by reporting ocean hazards</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Hazard Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Type of Ocean Hazard *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {hazardTypes.map((type) => (
                  <div
                    key={type.value}
                    onClick={() => handleInputChange('hazardType', type.value)}
                    className={`relative cursor-pointer rounded-lg border p-4 hover:bg-gray-50 transition-colors duration-200 ${
                      formData.hazardType === type.value 
                        ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' 
                        : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={type.color}>
                        {type.icon}
                      </div>
                      <span className="ml-3 text-sm font-medium text-gray-900">{type.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="e.g., Santa Monica Pier, CA"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <MapPin className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
              </div>
            </div>

            {/* Coordinates */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GPS Coordinates
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.coordinates}
                  onChange={(e) => handleInputChange('coordinates', e.target.value)}
                  placeholder="Latitude, Longitude"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={getCurrentLocation}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors duration-200"
                >
                  Use Current
                </button>
              </div>
            </div>

            {/* Severity Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Severity Level *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {severityLevels.map((level) => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => handleInputChange('severity', level.value)}
                    className={`px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                      formData.severity === level.value
                        ? `${level.color} ring-2 ring-blue-500`
                        : `${level.color} hover:opacity-80`
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Detailed Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Please describe what you observed in detail..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Include time, wave height estimates, unusual colors, sounds, or marine life behavior
              </p>
            </div>

            {/* Contact Information */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Information *
              </label>
              <input
                type="text"
                value={formData.contactInfo}
                onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                placeholder="Email or phone number for follow-up"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Photo Evidence (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors duration-200">
                <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Click to upload photos or drag and drop</p>
                <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting || !formData.hazardType || !formData.location || !formData.description || !formData.severity || !formData.contactInfo}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Submitting Report...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Emergency Report
                  </>
                )}
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-md p-4">
              <div className="flex">
                <AlertTriangle className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <div className="ml-3">
                  <p className="text-sm text-amber-700">
                    <strong>Emergency Situations:</strong> If you are in immediate danger, 
                    call emergency services (911) first before submitting this report.
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportSubmission;
import React, { useState } from 'react';
import { 
  MapPin, 
  Camera, 
  TrendingUp, 
  MessageSquare, 
  Globe, 
  Bell,
  Users,
  Shield,
  Zap,
  Eye,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (view: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [showReportForm, setShowReportForm] = useState(false);

  const keyFeatures = [
    {
      icon: <MapPin className="h-8 w-8 text-blue-600" />,
      title: "Real-Time Reporting",
      description: "Citizens submit geotagged reports with photos and videos for immediate hazard documentation.",
      color: "bg-blue-50 border-blue-200"
    },
    {
      icon: <Eye className="h-8 w-8 text-green-600" />,
      title: "Interactive Map",
      description: "View live reports, hotspots, and verified incidents across your region in real-time.",
      color: "bg-green-50 border-green-200"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-purple-600" />,
      title: "Predictive Alerts",
      description: "AI-powered Threat Confidence Score forecasts potential hazards before they occur.",
      color: "bg-purple-50 border-purple-200"
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-orange-600" />,
      title: "Social Media Insights",
      description: "Detect trends, keywords, and sentiment from social platforms for early warning signals.",
      color: "bg-orange-50 border-orange-200"
    },
    {
      icon: <Globe className="h-8 w-8 text-indigo-600" />,
      title: "Multilingual Support",
      description: "Works in regional languages with offline mode for areas with limited connectivity.",
      color: "bg-indigo-50 border-indigo-200"
    },
    {
      icon: <Bell className="h-8 w-8 text-red-600" />,
      title: "Emergency Notifications",
      description: "Instant alerts via SMS, push notifications, and emergency broadcast systems.",
      color: "bg-red-50 border-red-200"
    }
  ];

  const stats = [
    { number: "50K+", label: "Active Users", icon: <Users className="h-5 w-5" /> },
    { number: "12K", label: "Reports Submitted", icon: <Shield className="h-5 w-5" /> },
    { number: "98%", label: "Accuracy Rate", icon: <CheckCircle className="h-5 w-5" /> },
    { number: "24/7", label: "Monitoring", icon: <Zap className="h-5 w-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-blue-600 rounded-full">
                <Shield className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Protect Your
              <span className="text-blue-600 block">Coastal Community</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Poseidon AI combines crowdsourced reports, social media intelligence, and real-time oceanographic data 
              to provide predictive insights and faster warnings for ocean hazards.
            </p>
            
            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button 
                onClick={() => setShowReportForm(true)}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <AlertTriangle className="h-5 w-5 inline mr-2" />
                Report Hazard
              </button>
              <button 
                onClick={() => onNavigate('map')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <MapPin className="h-5 w-5 inline mr-2" />
                View Live Map
              </button>
              <button 
                onClick={() => onNavigate('about')}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-4 px-8 rounded-lg transition-all duration-200 border border-gray-300"
              >
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2 text-blue-600">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Key Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Ocean Safety Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced technology meets community engagement to create the most effective ocean hazard monitoring system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFeatures.map((feature, index) => (
              <div 
                key={index} 
                className={`p-8 rounded-xl border-2 ${feature.color} hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
              >
                <div className="mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Poseidon AI Works
            </h2>
            <p className="text-xl text-gray-600">
              Three simple steps to community-powered ocean safety
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Report & Document</h3>
              <p className="text-gray-600">
                Citizens submit geotagged reports with photos and videos when they observe ocean hazards or unusual conditions.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">AI Analysis</h3>
              <p className="text-gray-600">
                Our AI system analyzes reports, social media data, and oceanographic sensors to calculate threat confidence scores.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Alert & Protect</h3>
              <p className="text-gray-600">
                Verified threats trigger immediate alerts via SMS, push notifications, and emergency broadcast systems.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join the Ocean Safety Network
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Be part of a community-driven early warning system that saves lives and protects coastal areas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onNavigate('register')}
              className="bg-white hover:bg-gray-100 text-blue-600 font-semibold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Get Started Today
            </button>
            <button 
              onClick={() => onNavigate('dashboard')}
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-4 px-8 rounded-lg transition-all duration-200"
            >
              View Dashboard
            </button>
          </div>
        </div>
      </div>

      {/* Report Form Modal */}
      {showReportForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Quick Hazard Report</h3>
              <button 
                onClick={() => setShowReportForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            <p className="text-gray-600 mb-4">
              For detailed reporting with photos and GPS location, please use our full reporting system.
            </p>
            <div className="space-y-4">
              <button 
                onClick={() => {
                  setShowReportForm(false);
                  onNavigate('report');
                }}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200"
              >
                Open Full Report Form
              </button>
              <button 
                onClick={() => setShowReportForm(false)}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 px-4 rounded-md transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
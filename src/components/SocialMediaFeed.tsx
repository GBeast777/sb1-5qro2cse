import React, { useState, useEffect } from 'react';
import { MessageSquare, Heart, Share, AlertTriangle, TrendingUp, MapPin, Clock } from 'lucide-react';

interface SocialPost {
  id: string;
  platform: 'twitter' | 'instagram' | 'facebook';
  username: string;
  content: string;
  location: string;
  timestamp: string;
  likes: number;
  shares: number;
  hazardKeywords: string[];
  confidenceScore: number;
  verified: boolean;
}

interface TrendingTopic {
  keyword: string;
  mentions: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  trend: 'up' | 'down' | 'stable';
}

const SocialMediaFeed: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'high-confidence' | 'verified'>('all');
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[]>([]);

  const mockPosts: SocialPost[] = [
    {
      id: '1',
      platform: 'twitter',
      username: '@beachwalker_ca',
      content: 'Massive waves hitting Huntington Beach pier right now! Never seen anything like this. Water is coming up way higher than normal. #tsunami #waves #emergency',
      location: 'Huntington Beach, CA',
      timestamp: '5 minutes ago',
      likes: 127,
      shares: 89,
      hazardKeywords: ['tsunami', 'waves', 'emergency'],
      confidenceScore: 0.87,
      verified: false
    },
    {
      id: '2',
      platform: 'instagram',
      username: '@marina_life',
      content: 'Water levels at Marina del Rey rising fast - boats are struggling to stay moored. This is not normal for this time of day. Anyone else seeing this?',
      location: 'Marina del Rey, CA',
      timestamp: '12 minutes ago',
      likes: 45,
      shares: 23,
      hazardKeywords: ['water levels', 'rising', 'marina'],
      confidenceScore: 0.72,
      verified: true
    },
    {
      id: '3',
      platform: 'facebook',
      username: 'Sarah Chen',
      content: 'All the seagulls and pelicans just flew inland at once from the beach. My grandmother always said this was a sign of big waves coming. Staying away from the water today.',
      location: 'Santa Monica, CA',
      timestamp: '18 minutes ago',
      likes: 34,
      shares: 12,
      hazardKeywords: ['seagulls', 'pelicans', 'waves', 'beach'],
      confidenceScore: 0.65,
      verified: false
    },
    {
      id: '4',
      platform: 'twitter',
      username: '@surfer_dude_sd',
      content: 'Whoa! Just saw a massive wall of water approaching from the horizon near La Jolla. This is NOT a normal wave set. Everyone get to higher ground NOW! #tsunami #lajolla',
      location: 'La Jolla, CA',
      timestamp: '3 minutes ago',
      likes: 234,
      shares: 156,
      hazardKeywords: ['wall of water', 'tsunami', 'higher ground'],
      confidenceScore: 0.94,
      verified: true
    },
    {
      id: '5',
      platform: 'instagram',
      username: '@fisherman_joe',
      content: 'Fish are acting really strange today - jumping out of the water like crazy. In 30 years of fishing, I\'ve only seen this before big storms. Something\'s coming.',
      location: 'Monterey Bay, CA',
      timestamp: '25 minutes ago',
      likes: 67,
      shares: 31,
      hazardKeywords: ['fish', 'strange', 'jumping', 'storms'],
      confidenceScore: 0.58,
      verified: false
    }
  ];

  const mockTrends: TrendingTopic[] = [
    { keyword: '#tsunami', mentions: 1247, sentiment: 'negative', trend: 'up' },
    { keyword: '#waves', mentions: 892, sentiment: 'negative', trend: 'up' },
    { keyword: '#emergency', mentions: 634, sentiment: 'negative', trend: 'up' },
    { keyword: '#higherground', mentions: 423, sentiment: 'neutral', trend: 'up' },
    { keyword: '#marinelife', mentions: 312, sentiment: 'neutral', trend: 'stable' }
  ];

  useEffect(() => {
    setTrendingTopics(mockTrends);
  }, []);

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'twitter': return 'bg-blue-500';
      case 'instagram': return 'bg-pink-500';
      case 'facebook': return 'bg-blue-600';
      default: return 'bg-gray-500';
    }
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 0.8) return 'text-red-600 bg-red-100';
    if (score >= 0.6) return 'text-orange-600 bg-orange-100';
    return 'text-yellow-600 bg-yellow-100';
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600';
      case 'negative': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-3 w-3 text-red-500" />;
      case 'down': return <TrendingUp className="h-3 w-3 text-green-500 transform rotate-180" />;
      default: return <div className="h-3 w-3 bg-gray-400 rounded-full"></div>;
    }
  };

  const filteredPosts = mockPosts.filter(post => {
    switch (selectedFilter) {
      case 'high-confidence': return post.confidenceScore >= 0.7;
      case 'verified': return post.verified;
      default: return true;
    }
  });

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Social Media Intelligence</h1>
          <p className="text-gray-600">AI-powered early detection from social media platforms</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Trending Topics Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Trending Topics</h2>
                <p className="text-sm text-gray-600">Last 24 hours</p>
              </div>
              <div className="p-6 space-y-4">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center">
                        <span className="font-medium text-gray-900">{topic.keyword}</span>
                        {getTrendIcon(topic.trend)}
                      </div>
                      <div className="text-sm text-gray-600">{topic.mentions.toLocaleString()} mentions</div>
                    </div>
                    <div className={`text-xs ${getSentimentColor(topic.sentiment)}`}>
                      {topic.sentiment}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Filter Posts</h2>
              </div>
              <div className="p-6 space-y-3">
                <button
                  onClick={() => setSelectedFilter('all')}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                    selectedFilter === 'all' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
                  }`}
                >
                  All Posts ({mockPosts.length})
                </button>
                <button
                  onClick={() => setSelectedFilter('high-confidence')}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                    selectedFilter === 'high-confidence' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
                  }`}
                >
                  High Confidence ({mockPosts.filter(p => p.confidenceScore >= 0.7).length})
                </button>
                <button
                  onClick={() => setSelectedFilter('verified')}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                    selectedFilter === 'verified' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
                  }`}
                >
                  Verified Users ({mockPosts.filter(p => p.verified).length})
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">AI Analysis</h2>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Posts Analyzed</span>
                  <span className="text-sm font-medium">2,847</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Hazard Keywords</span>
                  <span className="text-sm font-medium">156</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">High Confidence</span>
                  <span className="text-sm font-medium text-red-600">23</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Response Time</span>
                  <span className="text-sm font-medium">2.3 min</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Feed */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow-md">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full ${getPlatformColor(post.platform)} flex items-center justify-center text-white text-xs font-bold mr-3`}>
                          {post.platform[0].toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center">
                            <span className="font-medium text-gray-900">{post.username}</span>
                            {post.verified && (
                              <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                Verified
                              </span>
                            )}
                          </div>
                          <div className="flex items-center text-sm text-gray-500">
                            <MapPin className="h-3 w-3 mr-1" />
                            {post.location}
                            <Clock className="h-3 w-3 ml-3 mr-1" />
                            {post.timestamp}
                          </div>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${getConfidenceColor(post.confidenceScore)}`}>
                        {Math.round(post.confidenceScore * 100)}% confidence
                      </div>
                    </div>

                    <p className="text-gray-800 mb-4 leading-relaxed">{post.content}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.hazardKeywords.map((keyword, index) => (
                        <span 
                          key={index}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"
                        >
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          {keyword}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="flex items-center space-x-6 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          {post.likes}
                        </div>
                        <div className="flex items-center">
                          <Share className="h-4 w-4 mr-1" />
                          {post.shares}
                        </div>
                        <div className="flex items-center">
                          <MessageSquare className="h-4 w-4 mr-1" />
                          View Original
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors duration-200">
                          Verify
                        </button>
                        <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded text-xs font-medium transition-colors duration-200">
                          Flag
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No posts match your filter</h3>
                <p className="text-gray-600">Try adjusting your filter settings to see more social media intelligence.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaFeed;
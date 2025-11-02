import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Gift, TrendingUp, MapPin, Calendar, Target, Award } from 'lucide-react';

const GiveBack = () => {
  const [selectedCause, setSelectedCause] = useState('all');

  const causes = [
    { id: 'all', name: 'All Causes', icon: '🌟' },
    { id: 'education', name: 'Education', icon: '📚' },
    { id: 'housing', name: 'Housing', icon: '🏠' },
    { id: 'food', name: 'Food Security', icon: '🍽️' },
    { id: 'clothing', name: 'Clothing', icon: '👕' },
    { id: 'health', name: 'Healthcare', icon: '🏥' }
  ];

  const campaigns = [
    {
      id: 1,
      title: 'Books for Rural Schools',
      organization: 'Education For All',
      cause: 'education',
      location: 'Rural Maharashtra',
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=300&fit=crop',
      goal: 4000,
      current: 3000,
      supporters: 34,
      daysLeft: 15,
      impact: '500+ students will benefit'
    },
    {
      id: 2,
      title: 'Furniture for Homeless Shelters',
      organization: 'Home Sweet Home',
      cause: 'housing',
      location: 'Bengaluru, KA',
      image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=300&fit=crop',
      goal: 2500,
      current: 2000,
      supporters: 15,
      daysLeft: 8,
      impact: '50 families housed'
    },
    {
      id: 3,
      title: 'Winter Clothing Drive',
      organization: 'Warmth Project',
      cause: 'clothing',
      location: 'Delhi, DL',
      image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=300&fit=crop',
      goal: 8000,
      current: 7000,
      supporters: 52,
      daysLeft: 20,
      impact: '1000+ people helped'
    },
    {
      id: 4,
      title: 'Fresh Food for Communities',
      organization: 'Food First',
      cause: 'food',
      location: 'Kolkata, WB',
      image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=300&fit=crop',
      goal: 6500,
      current: 4000,
      supporters: 28,
      daysLeft: 12,
      impact: '300 families fed monthly'
    },
    {
      id: 5,
      title: 'Medical Equipment Donation',
      organization: 'Health Access',
      cause: 'health',
      location: 'Chennai, TN',
      image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&h=300&fit=crop',
      goal: 12000,
      current: 7500,
      supporters: 41,
      daysLeft: 25,
      impact: '5 clinics equipped'
    },
    {
      id: 6,
      title: 'School Supplies Initiative',
      organization: 'Bright Future',
      cause: 'education',
      location: 'Hyderabad, TS',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
      goal: 3000,
      current: 2500,
      supporters: 19,
      daysLeft: 10,
      impact: '200+ students supported'
    }
  ];

  const filteredCampaigns = selectedCause === 'all' 
    ? campaigns 
    : campaigns.filter(c => c.cause === selectedCause);

  const stats = [
    { icon: Gift, value: '50+', label: 'Items Donated', color: 'text-pink-600' },
    { icon: Users, value: '25+', label: 'People Helped', color: 'text-blue-600' },
    { icon: Target, value: '₹5K+', label: 'Value Given', color: 'text-green-600' },
    { icon: Award, value: '5+', label: 'Campaigns', color: 'text-purple-600' }
  ];

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 bg-pink-100 px-4 py-2 rounded-full mb-4">
            <Heart className="w-5 h-5 text-pink-600 fill-current" />
            <span className="text-sm font-semibold text-pink-800">Make a Difference</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Give Back to Your Community
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find local campaigns and create meaningful social impact. Every contribution helps build a better future.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg text-center"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 mb-3`}>
                <stat.icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mb-8">
          <div className="flex overflow-x-auto pb-4 gap-3 scrollbar-hide">
            {causes.map((cause) => (
              <button
                key={cause.id}
                onClick={() => setSelectedCause(cause.id)}
                className={`flex-shrink-0 flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedCause === cause.id
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                <span className="text-xl">{cause.icon}</span>
                <span>{cause.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCampaigns.map((campaign, index) => {
            const progress = (campaign.current / campaign.goal) * 100;
            
            return (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative">
                  <img
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-900 shadow-lg">
                      {campaign.daysLeft} days left
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {campaign.title}
                    </h3>
                    <p className="text-sm text-gray-600 flex items-center mb-2">
                      <Users className="w-4 h-4 mr-1.5" />
                      {campaign.organization}
                    </p>
                     <p className="text-sm text-gray-600 flex items-center">
                      <MapPin className="w-4 h-4 mr-1.5 text-blue-500" />
                      {campaign.location}
                    </p>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-semibold text-gray-900">
                        ₹{campaign.current.toLocaleString('en-IN')} raised
                      </span>
                      <span className="text-gray-600">
                        of ₹{campaign.goal.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-pink-500 to-rose-500 h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {campaign.supporters} supporters
                    </span>
                    <span className="flex items-center">
                      <TrendingUp className="w-4 h-4 mr-1 text-green-600" />
                      {campaign.impact}
                    </span>
                  </div>

                  <button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                    <Heart className="w-5 h-5 fill-current" />
                    <span>Donate Now</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-br from-pink-500 via-rose-500 to-red-500 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl"
        >
          <Heart className="w-16 h-16 mx-auto mb-6 fill-current" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start a Local Campaign
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Have items to donate or a cause you're passionate about in your area? Create a campaign and inspire your community.
          </p>
          <button className="bg-white text-pink-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            Create Campaign
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default GiveBack;

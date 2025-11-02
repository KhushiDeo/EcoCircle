import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Heart, MapPin, Clock, Star, TrendingUp } from 'lucide-react';
import { useLocationContext } from '../context/LocationContext';

const Marketplace = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { selectedLocation } = useLocationContext();

  const categories = [
    { id: 'all', name: 'All Items', icon: '🌍' },
    { id: 'electronics', name: 'Electronics', icon: '💻' },
    { id: 'furniture', name: 'Furniture', icon: '🪑' },
    { id: 'clothing', name: 'Clothing', icon: '👕' },
    { id: 'books', name: 'Books', icon: '📚' },
    { id: 'toys', name: 'Toys', icon: '🧸' },
    { id: 'appliances', name: 'Appliances', icon: '🔌' }
  ];

  const products = [
    {
      id: 1,
      name: 'Vintage Wooden Chair',
      category: 'furniture',
      price: 'Free',
      condition: 'Good',
      location: { area: 'Bandra West', city: 'Mumbai', state: 'Maharashtra' },
      image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop',
      timeAgo: '2 hours ago',
      impact: '5kg CO₂ saved'
    },
    {
      id: 2,
      name: 'MacBook Pro 2019',
      category: 'electronics',
      price: '₹32,000',
      condition: 'Excellent',
      location: { area: 'Koramangala', city: 'Bengaluru', state: 'Karnataka' },
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
      timeAgo: '5 hours ago',
      impact: '25kg CO₂ saved'
    },
    {
      id: 3,
      name: 'Kids Books Collection',
      category: 'books',
      price: 'Free',
      condition: 'Like New',
      location: { area: 'Hauz Khas Village', city: 'Delhi', state: 'Delhi' },
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop',
      timeAgo: '1 day ago',
      impact: '3kg CO₂ saved'
    },
    {
      id: 4,
      name: 'Designer Jacket',
      category: 'clothing',
      price: '₹3,500',
      condition: 'Very Good',
      location: { area: 'T. Nagar', city: 'Chennai', state: 'Tamil Nadu' },
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop',
      timeAgo: '3 hours ago',
      impact: '8kg CO₂ saved'
    },
    {
      id: 5,
      name: 'Coffee Maker',
      category: 'appliances',
      price: '₹2,000',
      condition: 'Good',
      location: { area: 'Park Street', city: 'Kolkata', state: 'West Bengal' },
      image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop',
      timeAgo: '6 hours ago',
      impact: '12kg CO₂ saved'
    },
    {
      id: 6,
      name: 'Educational Toys Set',
      category: 'toys',
      price: 'Free',
      condition: 'Excellent',
      location: { area: 'Jubilee Hills', city: 'Hyderabad', state: 'Telangana' },
      image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=300&fit=crop',
      timeAgo: '4 hours ago',
      impact: '4kg CO₂ saved'
    },
    {
      id: 7,
      name: 'Used Bicycle',
      category: 'other',
      price: '₹1,500',
      condition: 'Good',
      location: { area: 'Viman Nagar', city: 'Pune', state: 'Maharashtra' },
      image: 'https://images.unsplash.com/photo-1559348349-86f1f65817fe?w=400&h=300&fit=crop',
      timeAgo: '1 day ago',
      impact: '15kg CO₂ saved'
    },
    {
      id: 8,
      name: 'Fiction Novels Pack',
      category: 'books',
      price: 'Free',
      condition: 'Good',
      location: { area: 'Indiranagar', city: 'Bengaluru', state: 'Karnataka' },
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop',
      timeAgo: '2 days ago',
      impact: '4kg CO₂ saved'
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation = 
      (!selectedLocation.state || product.location.state === selectedLocation.state) &&
      (!selectedLocation.city || product.location.city === selectedLocation.city) &&
      (!selectedLocation.area || product.location.area === selectedLocation.area);

    return matchesCategory && matchesSearch && matchesLocation;
  });

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Circular Marketplace
          </h1>
          <p className="text-lg text-gray-600">
            Find items in {selectedLocation.city || selectedLocation.state || 'your area'} and give products a second life
          </p>
        </motion.div>

        <div className="mb-8 bg-white rounded-xl shadow-lg p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors">
              <Filter className="w-5 h-5" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex overflow-x-auto pb-4 gap-3 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex-shrink-0 flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                    <Heart className="w-5 h-5 text-pink-500" />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex items-center space-x-1 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    <TrendingUp className="w-4 h-4" />
                    <span>{product.impact}</span>
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-xl font-bold text-green-600">
                    {product.price}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="w-4 h-4 mr-2 text-yellow-500 fill-current" />
                    <span className="font-medium">{product.condition}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                    <span>{product.location.area}, {product.location.city}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{product.timeAgo}</span>
                  </div>
                </div>

                <button className="w-full gradient-primary text-white py-3 rounded-lg font-semibold hover:shadow-xl transition-all duration-300">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-600">Try adjusting your search or location filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;

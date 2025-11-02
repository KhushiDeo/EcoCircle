import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Star, Wrench, Phone } from 'lucide-react';
import { useLocationContext } from '../context/LocationContext';

const RepairServices = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { selectedLocation } = useLocationContext();

  const categories = [
    { id: 'all', name: 'All Services', icon: '🛠️' },
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'appliances', name: 'Appliances', icon: '🔌' },
    { id: 'furniture', name: 'Furniture', icon: '🪑' },
    { id: 'vehicles', name: 'Vehicles', icon: '🚗' },
    { id: 'clothing', name: 'Clothing', icon: '👕' },
  ];

  const services = [
    {
      id: 1,
      name: 'QuickFix Mobiles',
      category: 'electronics',
      specialty: 'Screen & Battery Replacement',
      rating: 4.8,
      reviews: 125,
      location: { area: 'Koramangala', city: 'Bengaluru', state: 'Karnataka' },
      image: 'https://images.unsplash.com/photo-1603203593399-54101428a929?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Appliance Care India',
      category: 'appliances',
      specialty: 'Washing Machine & AC Repair',
      rating: 4.5,
      reviews: 88,
      location: { area: 'Andheri', city: 'Mumbai', state: 'Maharashtra' },
      image: 'https://images.unsplash.com/photo-1596008610939-a7585f11b578?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      name: 'The Furniture Restorers',
      category: 'furniture',
      specialty: 'Wood Polishing & Upholstery',
      rating: 4.9,
      reviews: 97,
      location: { area: 'Hauz Khas Village', city: 'Delhi', state: 'Delhi' },
      image: 'https://images.unsplash.com/photo-1561223242-536defa24683?w=400&h=300&fit=crop',
    },
    {
      id: 4,
      name: 'Stitch & Sew Tailors',
      category: 'clothing',
      specialty: 'Alterations & Damage Repair',
      rating: 4.7,
      reviews: 210,
      location: { area: 'T. Nagar', city: 'Chennai', state: 'Tamil Nadu' },
      image: 'https://images.unsplash.com/photo-1549032305-e816fabf0dd2?w=400&h=300&fit=crop',
    },
     {
      id: 5,
      name: 'Laptop Wizards',
      category: 'electronics',
      specialty: 'Hardware & Software Fixes',
      rating: 4.6,
      reviews: 150,
      location: { area: 'Hitech City', city: 'Hyderabad', state: 'Telangana' },
      image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=300&fit=crop',
    },
    {
      id: 6,
      name: 'AutoMechanix',
      category: 'vehicles',
      specialty: 'Bike & Car Servicing',
      rating: 4.4,
      reviews: 302,
      location: { area: 'Viman Nagar', city: 'Pune', state: 'Maharashtra' },
      image: 'https://images.unsplash.com/photo-1553792532-60a8031381ed?w=400&h=300&fit=crop',
    }
  ];

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || service.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation = 
      (!selectedLocation.state || service.location.state === selectedLocation.state) &&
      (!selectedLocation.city || service.location.city === selectedLocation.city) &&
      (!selectedLocation.area || service.location.area === selectedLocation.area);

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
            Find Repair Services
          </h1>
          <p className="text-lg text-gray-600">
            Connect with local experts in {selectedLocation.city || selectedLocation.state || 'your area'} to fix your items.
          </p>
        </motion.div>

        <div className="mb-8 bg-white rounded-xl shadow-lg p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for services (e.g., 'screen repair')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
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
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-900 shadow-lg flex items-center">
                  <Star className="w-4 h-4 mr-1 text-yellow-500 fill-current" />
                  {service.rating} ({service.reviews})
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                  {service.name}
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Wrench className="w-4 h-4 mr-2 text-gray-500" />
                    <span className="font-medium">{service.specialty}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                    <span>{service.location.area}, {service.location.city}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Contact Business</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wrench className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No services found</h3>
            <p className="text-gray-600">Try adjusting your search or location filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RepairServices;

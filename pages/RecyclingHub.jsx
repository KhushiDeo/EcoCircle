import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Package, Scale, Factory } from 'lucide-react';
import { useLocationContext } from '../context/LocationContext';

const RecyclingHub = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { selectedLocation } = useLocationContext();

  const categories = [
    { id: 'all', name: 'All Materials', icon: '♻️' },
    { id: 'plastic', name: 'Plastic', icon: '🧴' },
    { id: 'metal', name: 'Metal', icon: '🔩' },
    { id: 'paper', name: 'Paper', icon: '📄' },
    { id: 'glass', name: 'Glass', icon: '🍾' },
    { id: 'ewaste', name: 'E-Waste', icon: '💻' },
  ];

  const materials = [
    {
      id: 1,
      name: 'Bulk PET Plastic Bottles',
      category: 'plastic',
      quantity: '500 kg',
      price: '₹25/kg',
      listedBy: 'GreenCycle Pvt. Ltd.',
      location: { area: 'Peenya', city: 'Bengaluru', state: 'Karnataka' },
      image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Scrap Aluminum',
      category: 'metal',
      quantity: '2 Tonnes',
      price: '₹150/kg',
      listedBy: 'MetalScrappers Inc.',
      location: { area: 'Chakan', city: 'Pune', state: 'Maharashtra' },
      image: 'https://images.unsplash.com/photo-1612214016044-b4a13b63110a?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      name: 'Used Cardboard Boxes',
      category: 'paper',
      quantity: '1 Tonne',
      price: '₹10/kg',
      listedBy: 'A-1 Packaging',
      location: { area: 'Okhla', city: 'Delhi', state: 'Delhi' },
      image: 'https://images.unsplash.com/photo-1570126618953-add786939e43?w=400&h=300&fit=crop',
    },
    {
      id: 4,
      name: 'Mixed Color Glass Bottles',
      category: 'glass',
      quantity: '800 kg',
      price: '₹5/kg',
      listedBy: 'User_RameshS',
      location: { area: 'T. Nagar', city: 'Chennai', state: 'Tamil Nadu' },
      image: 'https://images.unsplash.com/photo-1596706233959-b1d563a13745?w=400&h=300&fit=crop',
    },
     {
      id: 5,
      name: 'Non-functional Circuit Boards',
      category: 'ewaste',
      quantity: '150 kg',
      price: 'Offers Invited',
      listedBy: 'E-Waste Solutions',
      location: { area: 'Uppal', city: 'Hyderabad', state: 'Telangana' },
      image: 'https://images.unsplash.com/photo-1594704423285-18108a935a8b?w=400&h=300&fit=crop',
    },
  ];

  const filteredMaterials = materials.filter(material => {
    const matchesCategory = selectedCategory === 'all' || material.category === selectedCategory;
    const matchesSearch = material.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation = 
      (!selectedLocation.state || material.location.state === selectedLocation.state) &&
      (!selectedLocation.city || material.location.city === selectedLocation.city) &&
      (!selectedLocation.area || material.location.area === selectedLocation.area);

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
            Recycling Materials Hub
          </h1>
          <p className="text-lg text-gray-600">
            Connect with manufacturers and recyclers to trade bulk materials.
          </p>
        </motion.div>

        <div className="mb-8 bg-white rounded-xl shadow-lg p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for materials (e.g., 'PET plastic')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg'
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
          {filteredMaterials.map((material, index) => (
            <motion.div
              key={material.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={material.image}
                  alt={material.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                 <div className="absolute bottom-3 left-3 bg-purple-600/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-white shadow-lg flex items-center">
                  {material.price}
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors mb-2">
                  {material.name}
                </h3>
                
                <div className="space-y-2 mb-4">
                   <div className="flex items-center text-sm text-gray-600">
                    <Scale className="w-4 h-4 mr-2 text-gray-500" />
                    <span className="font-medium">{material.quantity}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Factory className="w-4 h-4 mr-2 text-gray-500" />
                    <span>Listed by: {material.listedBy}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                    <span>{material.location.area}, {material.location.city}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-3 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2">
                  <Package className="w-5 h-5" />
                  <span>Make an Offer</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No materials found</h3>
            <p className="text-gray-600">Try adjusting your search or location filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecyclingHub;

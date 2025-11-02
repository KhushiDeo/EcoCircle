import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, Mail, Heart, Leaf } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-green-900 text-white mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <Recycle className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">EcoCircle</span>
            </div>
            <p className="text-gray-300 text-sm">
              Connecting users, businesses, and manufacturers for a zero-waste ecosystem.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center space-x-2">
              <Recycle className="w-5 h-5" />
              <span>Explore</span>
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link to="/used-goods" className="hover:text-green-400 transition-colors">Used Goods</Link></li>
              <li><Link to="/services" className="hover:text-green-400 transition-colors">Repair Services</Link></li>
              <li><Link to="/materials" className="hover:text-green-400 transition-colors">Recycling Hub</Link></li>
              <li><Link to="/give-back" className="hover:text-green-400 transition-colors">Give Back</Link></li>
              <li><Link to="/impact" className="hover:text-green-400 transition-colors">Our Impact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center space-x-2">
              <Heart className="w-5 h-5" />
              <span>Our Mission</span>
            </h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start space-x-2">
                <Leaf className="w-4 h-4 mt-0.5 text-green-400" />
                <span>Reduce waste globally</span>
              </li>
              <li className="flex items-start space-x-2">
                <Leaf className="w-4 h-4 mt-0.5 text-green-400" />
                <span>Promote reuse & repair</span>
              </li>
              <li className="flex items-start space-x-2">
                <Leaf className="w-4 h-4 mt-0.5 text-green-400" />
                <span>Enable giving & sharing</span>
              </li>
              <li className="flex items-start space-x-2">
                <Leaf className="w-4 h-4 mt-0.5 text-green-400" />
                <span>Create social impact</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span>Get Involved</span>
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              Join our community and help build a sustainable future together.
            </p>
            <button className="w-full bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
              Partner With Us
            </button>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 EcoCircle. Building a sustainable future, one action at a time.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

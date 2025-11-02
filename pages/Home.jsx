import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Recycle, Heart, Wrench, Sparkles, ArrowRight, Leaf, Globe, Shield, ShoppingBag, Package, Briefcase, User, Factory } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: ShoppingBag,
      title: 'Exchange Goods',
      description: 'Buy and sell quality pre-loved items within your community.',
      color: 'from-green-500 to-emerald-500',
      path: '/used-goods'
    },
    {
      icon: Wrench,
      title: 'Find Services',
      description: 'Connect with local businesses for repair and restoration.',
      color: 'from-blue-500 to-cyan-500',
      path: '/services'
    },
    {
      icon: Package,
      title: 'Recycle Materials',
      description: 'Trade bulk materials with manufacturers and recyclers.',
      color: 'from-purple-500 to-indigo-500',
      path: '/materials'
    },
    {
      icon: Heart,
      title: 'Give Back',
      description: 'Donate items to those in need and make a social impact.',
      color: 'from-pink-500 to-rose-500',
      path: '/give-back'
    }
  ];

  const ecosystemParticipants = [
    {
      icon: User,
      name: 'For Individuals',
      description: 'Easily give items a second life, save money, and find local repair experts. Track your positive environmental impact.',
      color: 'text-green-600'
    },
    {
      icon: Briefcase,
      name: 'For Businesses',
      description: 'Offer repair services to a wider audience, source used goods, and manage waste sustainably by connecting with recyclers.',
      color: 'text-blue-600'
    },
    {
      icon: Factory,
      name: 'For Manufacturers',
      description: 'Source recycled raw materials directly from communities and businesses, closing the loop and reducing production costs.',
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-teal-50 to-blue-100 opacity-70"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              The Complete{' '}
              <span className="bg-gradient-to-r from-green-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">
                Circular Economy
              </span>
              {' '}Ecosystem
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              Connecting <b className="text-gray-800">users</b>, <b className="text-gray-800">businesses</b>, and <b className="text-gray-800">manufacturers</b> to create a zero-waste future. Exchange goods, find repair services, and recycle materials seamlessly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/used-goods"
                className="group gradient-primary text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Start Exploring</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/give-back"
                className="group bg-white text-gray-800 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-green-500 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Heart className="w-5 h-5 text-pink-500" />
                <span>Give Back</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              A Zero-Waste Ecosystem
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Four pillars to connect everyone in the circular economy.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-transparent"
              >
                <Link to={feature.path} className="block">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              For Everyone in the Circle
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              EcoCircle empowers every participant in the economy to be sustainable.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {ecosystemParticipants.map((participant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-white hover:shadow-xl transition-shadow duration-300 border"
              >
                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6`}>
                  <participant.icon className={`w-10 h-10 ${participant.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {participant.name}
                </h3>
                <p className="text-gray-600">
                  {participant.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-green-600 via-teal-600 to-blue-600 rounded-3xl shadow-2xl overflow-hidden max-w-4xl mx-auto"
          >
            <div className="p-8 md:p-12 text-center text-white">
              <Sparkles className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full p-3 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Make an Impact?
              </h2>
              <p className="text-lg text-white/90 mb-8">
                Join thousands of eco-conscious individuals, businesses, and manufacturers.
              </p>
              <Link
                to="/used-goods"
                className="inline-flex items-center space-x-2 bg-white text-green-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Users, Leaf, Heart, Recycle, Globe, Target } from 'lucide-react';

const Impact = () => {
  const globalStats = [
    { icon: Recycle, value: '1K+', label: 'Items Reused', color: 'from-green-500 to-emerald-500' },
    { icon: Leaf, value: '5+', label: 'Tons CO₂ Saved', color: 'from-blue-500 to-cyan-500' },
    { icon: Users, value: '100+', label: 'Active Members', color: 'from-purple-500 to-indigo-500' },
    { icon: Heart, value: '500+', label: 'Items Donated', color: 'from-pink-500 to-rose-500' }
  ];

  const personalStats = [
    { label: 'Items Reused', value: 24, icon: Recycle, color: 'text-green-600' },
    { label: 'CO₂ Saved', value: '145 kg', icon: Leaf, color: 'text-blue-600' },
    { label: 'Items Donated', value: 12, icon: Heart, color: 'text-pink-600' },
    { label: 'Impact Score', value: '8.5/10', icon: Award, color: 'text-purple-600' }
  ];

  const achievements = [
    { 
      title: 'Eco Warrior', 
      description: 'Reused 20+ items',
      icon: Award,
      earned: true,
      color: 'from-yellow-400 to-orange-500'
    },
    { 
      title: 'Green Champion', 
      description: 'Saved 100kg+ CO₂',
      icon: Leaf,
      earned: true,
      color: 'from-green-500 to-emerald-500'
    },
    { 
      title: 'Generous Heart', 
      description: 'Donated 10+ items',
      icon: Heart,
      earned: true,
      color: 'from-pink-500 to-rose-500'
    },
    { 
      title: 'Community Leader', 
      description: 'Started 5 campaigns',
      icon: Users,
      earned: false,
      color: 'from-gray-400 to-gray-500'
    }
  ];

  const monthlyImpact = [
    { month: 'Jan', items: 3, co2: 25 },
    { month: 'Feb', items: 4, co2: 32 },
    { month: 'Mar', items: 5, co2: 38 },
    { month: 'Apr', items: 4, co2: 28 },
    { month: 'May', items: 6, co2: 45 },
    { month: 'Jun', items: 2, co2: 15 }
  ];

  const maxValue = Math.max(...monthlyImpact.map(m => m.co2));

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="text-sm font-semibold text-green-800">Track Your Impact</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Your Environmental Impact
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See the positive change you're making for the planet and community
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-green-600 via-teal-600 to-blue-600 rounded-3xl p-8 md:p-12 mb-12 text-white shadow-2xl"
        >
          <div className="text-center mb-8">
            <Globe className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Our Growing Impact</h2>
            <p className="text-white/90">Together, we're building a sustainable movement.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {globalStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full mb-3`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-1">
                  {stat.value}
                </div>
                <div className="text-white/90 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-6 mb-8"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <TrendingUp className="w-6 h-6 mr-2 text-green-600" />
                Monthly Progress
              </h3>
              <div className="space-y-4">
                {monthlyImpact.map((data, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-gray-900">{data.month}</span>
                      <div className="flex items-center space-x-4">
                        <span className="text-gray-600">{data.items} items</span>
                        <span className="font-semibold text-green-600">{data.co2}kg CO₂</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(data.co2 / maxValue) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="bg-gradient-to-r from-green-500 to-teal-500 h-2.5 rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="w-6 h-6 mr-2 text-purple-600" />
                Achievements
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-xl border-2 ${
                      achievement.earned 
                        ? 'border-transparent bg-gradient-to-br ' + achievement.color + ' text-white shadow-lg' 
                        : 'border-gray-200 bg-gray-50 text-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <achievement.icon className="w-8 h-8" />
                      <div>
                        <h4 className="font-bold">{achievement.title}</h4>
                        <p className="text-sm opacity-90">{achievement.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Target className="w-6 h-6 mr-2 text-blue-600" />
                Your Stats
              </h3>
              <div className="space-y-4">
                {personalStats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow">
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <span className="font-medium text-gray-700">{stat.label}</span>
                    </div>
                    <span className="text-xl font-bold text-gray-900">{stat.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl p-6 text-white shadow-xl"
            >
              <Leaf className="w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold mb-2">Eco Tip of the Day</h3>
              <p className="text-white/90 leading-relaxed">
                India has banned many single-use plastic items. Carry a reusable water bottle and cloth bag to support the movement and reduce plastic pollution!
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <Globe className="w-16 h-16 gradient-primary rounded-full p-3 mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Keep Up the Great Work!
          </h2>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            You're part of a national movement towards sustainability. Every action counts!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="gradient-primary text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
              Share Your Impact
            </button>
            <button className="bg-gray-100 text-gray-900 px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300">
              View Goals
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Impact;

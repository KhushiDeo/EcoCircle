import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Recycle, Heart, Sparkles, BarChart3, MapPin, ChevronDown, ShoppingBag, Wrench, Package, User, LogOut, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocationContext } from '../context/LocationContext';
import { useAuth } from '../context/AuthContext';
import LocationSelector from './LocationSelector';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLocationSelectorOpen, setIsLocationSelectorOpen] = useState(false);
  const [isMarketplaceOpen, setMarketplaceOpen] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false);

  const { selectedLocation } = useLocationContext();
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const marketplaceRef = useRef(null);
  const profileRef = useRef(null);

  const navItems = [
    { name: 'Home', path: '/', icon: Recycle },
    { name: 'Give Back', path: '/give-back', icon: Heart },
    { name: 'AI Assistant', path: '/ai-assistant', icon: Sparkles },
    { name: 'Impact', path: '/impact', icon: BarChart3 },
  ];

  const marketplaceItems = [
    { name: 'Used Goods', path: '/used-goods', icon: ShoppingBag, description: 'Buy & sell pre-loved items.' },
    { name: 'Repair Services', path: '/services', icon: Wrench, description: 'Find local repair experts.' },
    { name: 'Recycling Hub', path: '/materials', icon: Package, description: 'Trade recyclable materials.' },
  ];

  const isActive = (path) => location.pathname === path;
  const isMarketplaceActive = () => marketplaceItems.some(item => isActive(item.path));

  const displayLocation = [selectedLocation.area, selectedLocation.city, selectedLocation.state].filter(Boolean).join(', ') || 'Select Location';

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (marketplaceRef.current && !marketplaceRef.current.contains(event.target)) {
        setMarketplaceOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 md:w-12 md:h-12 gradient-primary rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <Recycle className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                EcoCircle
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-green-50 hover:text-green-600'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              ))}

              <div className="relative" ref={marketplaceRef}>
                <button
                  onClick={() => setMarketplaceOpen(!isMarketplaceOpen)}
                  className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                    isMarketplaceActive()
                      ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-green-50 hover:text-green-600'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Marketplace</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMarketplaceOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isMarketplaceOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 p-2 z-50"
                    >
                      {marketplaceItems.map(item => (
                        <Link key={item.path} to={item.path} onClick={() => setMarketplaceOpen(false)} className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-lg mr-3"><item.icon className="w-5 h-5 text-green-600" /></div>
                            <div>
                                <p className="font-semibold text-gray-800">{item.name}</p>
                                <p className="text-xs text-gray-500">{item.description}</p>
                            </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="w-px h-6 bg-gray-200 mx-2"></div>

              <button
                onClick={() => setIsLocationSelectorOpen(true)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <MapPin className="w-4 h-4 text-blue-500" />
                <span className="truncate max-w-[120px] text-sm">{displayLocation}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {user ? (
                <div className="relative" ref={profileRef}>
                  <button onClick={() => setProfileOpen(!isProfileOpen)} className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-md hover:scale-110 transition-transform">
                    {user.email.charAt(0).toUpperCase()}
                  </button>
                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 p-2 z-50"
                      >
                        <div className="p-2 border-b">
                          <p className="text-sm font-semibold text-gray-800 truncate">{user.email}</p>
                        </div>
                        <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center w-full text-left p-2 rounded-lg hover:bg-gray-100 text-gray-700">
                          <User className="w-4 h-4 mr-2" /> Profile
                        </Link>
                        <button onClick={handleSignOut} className="flex items-center w-full text-left p-2 rounded-lg hover:bg-gray-100 text-red-600">
                          <LogOut className="w-4 h-4 mr-2" /> Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Login</Link>
                  <Link to="/signup" className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-green-500 to-teal-500 rounded-lg shadow-md hover:shadow-lg transition-shadow">Sign Up</Link>
                </div>
              )}
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden pb-4">
                <div className="flex flex-col space-y-2">
                  {navItems.map((item) => (
                    <Link key={item.path} to={item.path} onClick={() => setIsMenuOpen(false)} className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-3 ${isActive(item.path) ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg' : 'text-gray-700 hover:bg-green-50 hover:text-green-600'}`}>
                      <item.icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </Link>
                  ))}
                  <div className="border-t pt-2 mt-2">
                     <p className="px-4 py-2 font-semibold text-gray-500 text-sm">Marketplace</p>
                     {marketplaceItems.map(item => (
                        <Link key={item.path} to={item.path} onClick={() => setIsMenuOpen(false)} className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-3 ${isActive(item.path) ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg' : 'text-gray-700 hover:bg-green-50 hover:text-green-600'}`}>
                          <item.icon className="w-5 h-5" />
                          <span>{item.name}</span>
                        </Link>
                     ))}
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100" onClick={() => { setIsLocationSelectorOpen(true); setIsMenuOpen(false); }}>
                      <div className="flex items-center space-x-3"><MapPin className="w-5 h-5 text-blue-500" /><span className="font-medium truncate">{displayLocation}</span></div>
                      <ChevronDown className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    {user ? (
                      <>
                        <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100"><User className="w-5 h-5 mr-3" /> Profile</Link>
                        <button onClick={() => { handleSignOut(); setIsMenuOpen(false); }} className="flex items-center w-full text-left px-4 py-3 rounded-lg text-red-600 hover:bg-gray-100"><LogOut className="w-5 h-5 mr-3" /> Logout</button>
                      </>
                    ) : (
                      <>
                        <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100"><LogIn className="w-5 h-5 mr-3" /> Login</Link>
                        <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100"><User className="w-5 h-5 mr-3" /> Sign Up</Link>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>
      <LocationSelector isOpen={isLocationSelectorOpen} onClose={() => setIsLocationSelectorOpen(false)} />
    </>
  );
};

export default Header;

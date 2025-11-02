import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Search } from 'lucide-react';
import { useLocationContext } from '../context/LocationContext';
import { locationsData } from '../data/locations';

const LocationSelector = ({ isOpen, onClose }) => {
  const { selectedLocation, setSelectedLocation } = useLocationContext();
  
  const [internalState, setInternalState] = useState(selectedLocation.state || '');
  const [internalCity, setInternalCity] = useState(selectedLocation.city || '');
  const [internalArea, setInternalArea] = useState(selectedLocation.area || '');

  const [cities, setCities] = useState([]);
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    if (internalState && locationsData[internalState]) {
      setCities(Object.keys(locationsData[internalState]));
    } else {
      setCities([]);
    }
    setInternalCity('');
    setAreas([]);
    setInternalArea('');
  }, [internalState]);

  useEffect(() => {
    if (internalState && internalCity && locationsData[internalState]?.[internalCity]) {
      setAreas(locationsData[internalState][internalCity]);
    } else {
      setAreas([]);
    }
    setInternalArea('');
  }, [internalCity]);

  const handleSave = () => {
    setSelectedLocation({
      state: internalState,
      city: internalCity,
      area: internalArea,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <MapPin className="w-6 h-6 mr-2 text-blue-500" />
                Select Your Location
              </h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">State</label>
                <select
                  value={internalState}
                  onChange={(e) => setInternalState(e.target.value)}
                  className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select State</option>
                  {Object.keys(locationsData).map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">City</label>
                <select
                  value={internalCity}
                  onChange={(e) => setInternalCity(e.target.value)}
                  disabled={!internalState}
                  className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                >
                  <option value="">Select City</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Area</label>
                <select
                  value={internalArea}
                  onChange={(e) => setInternalArea(e.target.value)}
                  disabled={!internalCity}
                  className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                >
                  <option value="">Select Area (Optional)</option>
                  {areas.map((area) => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t rounded-b-2xl">
              <button
                onClick={handleSave}
                className="w-full gradient-primary text-white py-3 rounded-lg font-semibold hover:shadow-xl transition-all duration-300"
              >
                Apply Location
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LocationSelector;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import UsedGoods from './pages/UsedGoods';
import RepairServices from './pages/RepairServices';
import RecyclingHub from './pages/RecyclingHub';
import GiveBack from './pages/GiveBack';
import AIAssistant from './pages/AIAssistant';
import Impact from './pages/Impact';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { LocationProvider } from './context/LocationContext';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <LocationProvider>
          <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-teal-50 flex flex-col">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/used-goods" element={<UsedGoods />} />
                <Route path="/services" element={<RepairServices />} />
                <Route path="/materials" element={<RecyclingHub />} />
                <Route path="/give-back" element={<GiveBack />} />
                <Route path="/ai-assistant" element={<AIAssistant />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />

                {/* Protected Routes */}
                <Route path="/impact" element={<ProtectedRoute><Impact /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              </Routes>
            </main>
            <Footer />
          </div>
        </LocationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

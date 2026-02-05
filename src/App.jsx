import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useAuth } from './contextapi/AuthContext';

import NavBar from './NavBar';
import SideNavBar from './SideNavBar';
import Home from './Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import PrivateRoute from './components/PrivateRoute';
import MyVideos from './pages/MyVideos';
import CreatePage from './pages/CreatePage';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/AdminRoute';
import VideoDetail from './pages/VideoDetail';
import Bookmarks from './pages/Bookmarks';
import SettingsPage from './pages/Settings';
import HistoryPage from './pages/HistoryPage';
import HelpPage from './pages/HelpPage';
import FeedbackPage from './pages/Feedback';
import './Style.css';

function App() {
  const [sideNavbar, setSideNavbar] = useState(true);
  const { isLoggedIn } = useAuth();
  const role = sessionStorage.getItem('role');

  return (
    <BrowserRouter>
      <div className="fullHomePage">
        <NavBar setSideNavbarFunc={setSideNavbar} sideNavbar={sideNavbar} />
        <div className="home">
          <SideNavBar sideNavbar={sideNavbar} />
          <div className="main-content">
            <Routes>

              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/create" element={<CreatePage />} />
              <Route path="/bookmarks" element={<Bookmarks />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/feedback" element={<FeedbackPage />} />
              {/* Signin redirect based on role */}
              <Route
                path="/signin"
                element={
                  isLoggedIn ? (
                    role === 'ADMIN' ? <Navigate to="/admin" /> : <Navigate to="/dashboard" />
                  ) : (
                    <SignIn />
                  )
                }
              />

              {/* Protected routes */}
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Home />
                  </PrivateRoute>
                }
              />

              <Route
                path="/myvideos"
                element={
                  <PrivateRoute>
                    <MyVideos />
                  </PrivateRoute>
                }
              />
              <Route path="/video/:videoId" element={<VideoDetail />} />
              {/* Admin only route */}
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />

            </Routes>
            <ToastContainer position="top-center" autoClose={1500} />
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

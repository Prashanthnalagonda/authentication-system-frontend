import React from 'react';
import axios from 'axios';

function Dashboard({ setIsLoggedIn }) {
  const handleLogout = async () => {
    await axios.post(
      'http://localhost:5000/api/auth/logout',
      {},
      { withCredentials: true }
    );
    setIsLoggedIn(false);
  };

  const handleUpdateProfile = () => {
    alert('🛠 Update Profile functionality coming soon!');
  };

  const handleSettings = () => {
    alert('Settings functionality coming soon!');
  };

  return (
    <div className="container">
      <h2>Welcome to Your Dashboard</h2>
      
      <div className="dashboard-content">
        <p className="message">You are successfully logged in.</p>
        <p style={{ fontSize: '16px', color: '#555' }}>
           Here you can manage your account and settings.
        </p>

        <div className="action-buttons">
          <button onClick={handleUpdateProfile}>Update Profile</button>
          <button onClick={handleSettings}>Settings</button>
        </div>
      </div>

      <button className="logout" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;

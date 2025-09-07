import React, { useState, useEffect } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import axios from 'axios';
import './index.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Optional: Check session validity from backend
    axios.get('http://localhost:5000/api/auth/check-session', { withCredentials: true })
      .then(res => {
        if (res.data.loggedIn) setIsLoggedIn(true);
      })
      .catch(() => setIsLoggedIn(false));
  }, []);

  return (
    <>
      {isLoggedIn ? (
        <Dashboard setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <div>
          <Register />
          <Login setIsLoggedIn={setIsLoggedIn} />
        </div>
      )}
    </>
  );
}

export default App;

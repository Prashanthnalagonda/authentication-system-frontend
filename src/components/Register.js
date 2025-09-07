import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleRegister = async () => {
    setErrorMsg('');

    if (!validateEmail(email)) {
      setErrorMsg('Invalid email format.');
      return;
    }

    if (password.trim() === '') {
      setErrorMsg(' Password cannot be empty.');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/auth/register', { email, password });
      alert('Registered successfully!');
    } catch (error) {
      setErrorMsg(error.response.data.message || 'Registration failed.');
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>
      {errorMsg && <p className="error">{errorMsg}</p>}
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;

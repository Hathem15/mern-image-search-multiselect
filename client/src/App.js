import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SearchPage from './pages/SearchPage';
import Login from './pages/Login';
import HistoryPage from './pages/HistoryPage';
import axios from 'axios';

export const API = axios.create({
  baseURL: 'http://localhost:5000',
  withCredentials: true
});

function App(){
  const [user, setUser] = useState(null);

  useEffect(()=> {
    API.get('/api/top-searches').then(()=> setUser(true)).catch(()=> setUser(null));
  },[]);

  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <header style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <h2>MERN Image Search</h2>
          <nav>
            {!user ? <Link to="/login">Login</Link> : <a href="http://localhost:5000/auth/logout">Logout</a>}
            {' '}|{' '}
            <Link to="/">Search</Link> {' '}|{' '}
            <Link to="/history">History</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<SearchPage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

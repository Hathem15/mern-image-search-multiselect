import React, { useEffect, useState } from 'react';
import { API } from '../App';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);

  useEffect(()=> {
    loadHistory();
  },[]);

  const loadHistory = async () => {
    try {
      const res = await API.get('/api/history');
      setHistory(res.data);
    } catch (err) {
      console.error(err);
      alert('Unable to load history (are you logged in?)');
    }
  };

  return (
    <div>
      <h3>Your Search History</h3>
      <ul>
        {history.map((h,i) => (
          <li key={i}>
            {h.term} - {new Date(h.timestamp).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryPage;

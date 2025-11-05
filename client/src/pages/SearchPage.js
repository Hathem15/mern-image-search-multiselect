import React, { useEffect, useState } from 'react';
import { API } from '../App';
import ImageGrid from '../shared/ImageGrid';

const SearchPage = () => {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState({});
  const [topSearches, setTopSearches] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(()=> {
    fetchTop();
  },[]);

  const fetchTop = async () => {
    try {
      const res = await API.get('/api/top-searches');
      setTopSearches(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const doSearch = async (e) => {
    e.preventDefault();
    if (!term) return;
    try {
      const res = await API.post('/api/search', { term });
      setResults(res.data.results);
      setTotal(res.data.total);
      setSelected({});
      fetchTop();
    } catch (err) {
      alert('Search failed. Make sure you are logged in.');
      console.error(err);
    }
  };

  const toggleSelect = (id, img) => {
    setSelected(prev => {
      const copy = { ...prev };
      if (copy[id]) delete copy[id];
      else copy[id] = img;
      return copy;
    });
  };

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <strong>Top Searches:</strong>{' '}
        {topSearches.map(t => <span key={t.term} style={{ marginRight: 8 }}>{t.term} ({t.count})</span>)}
      </div>

      <form onSubmit={doSearch} style={{ marginBottom: 12 }}>
        <input value={term} onChange={e=>setTerm(e.target.value)} placeholder="Search images..." />
        <button type="submit">Search</button>
      </form>

      <div style={{ marginBottom: 8 }}>
        <strong>You searched for:</strong> {term} — {total} results.
      </div>

      <div style={{ marginBottom: 8 }}>
        <strong>Selected:</strong> {Object.keys(selected).length} images
      </div>

      <ImageGrid images={results} selected={selected} onToggle={toggleSelect} />
    </div>
  );
};

export default SearchPage;

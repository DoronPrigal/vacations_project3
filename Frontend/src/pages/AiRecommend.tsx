import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../AuthContext';
import './AiRecommend.css';

export default function AiRecommend() {
  const { token } = useAuth();
  const [destination, setDestination] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setRecommendation('');
    setLoading(true);
    try {
      const { data } = await axios.post(
        'http://localhost:3001/api/ai/recommend',
        { destination },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRecommendation(data.recommendation);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to get recommendation');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ai-page">
      <h1>AI Travel Recommendation</h1>
      <p className="ai-subtitle">Enter a destination and get personalized travel tips.</p>

      <form onSubmit={handleSubmit} className="ai-form">
        <input
          type="text"
          placeholder="e.g. Tokyo, Japan"
          value={destination}
          onChange={e => setDestination(e.target.value)}
          className="ai-input"
          aria-label="Destination"
        />
        <button type="submit" className="btn-primary" disabled={!destination.trim() || loading}>
          {loading ? 'Getting tips...' : 'Get Recommendation'}
        </button>
      </form>

      {error && <p className="error-msg">{error}</p>}

      {recommendation && (
        <div className="ai-result">
          <h2>Tips for {destination}</h2>
          <p>{recommendation}</p>
        </div>
      )}
    </div>
  );
}

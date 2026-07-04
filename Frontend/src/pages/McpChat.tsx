import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../AuthContext';
import './McpChat.css';

export default function McpChat() {
  const { token } = useAuth();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setAnswer('');
    setLoading(true);
    try {
      const { data } = await axios.post(
        'http://localhost:3001/api/mcp/ask',
        { question },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAnswer(data.answer);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to get answer');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mcp-page">
      <div className="mcp-card">
        <h1>Ask me anything about our vacations</h1>

        <form onSubmit={handleSubmit}>
          <div className="mcp-form-group">
            <label htmlFor="question">question</label>
            <textarea
              id="question"
              value={question}
              onChange={e => setQuestion(e.target.value)}
              rows={4}
              placeholder="e.g. How many active vacations are there? What is the average price?"
            />
          </div>

          <button type="submit" className="btn-primary mcp-btn" disabled={!question.trim() || loading}>
            {loading ? 'Asking...' : 'Ask'}
          </button>
        </form>

        {error && <p className="error-msg" style={{ marginTop: '1rem' }}>{error}</p>}

        {answer && (
          <div className="mcp-answer">
            <p>{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}

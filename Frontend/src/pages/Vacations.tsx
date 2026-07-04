import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../AuthContext';
import './Vacations.css';

interface Vacation {
  id: number;
  destination: string;
  description: string;
  startDate: string;
  endDate: string;
  price: number;
  imageFileName: string;
  likesCount: number;
  isLiked: number;
}

type Filter = 'all' | 'liked' | 'active' | 'notStarted';

export default function Vacations() {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [vacations, setVacations] = useState<Vacation[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const headers = { Authorization: `Bearer ${token}` };

  async function fetchVacations(f = filter, p = page) {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { page: p };
      if (f !== 'all') params.filter = f;
      const { data } = await axios.get('http://localhost:3001/api/vacations', { headers, params });
      setVacations(data.vacations);
      setTotalPages(data.totalPages);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchVacations(filter, page);
  }, [filter, page]);

  function handleFilterChange(f: Filter) {
    setFilter(f);
    setPage(1);
  }

  async function handleLike(vacation: Vacation) {
    // Optimistic update
    setVacations(prev =>
      prev.map(v =>
        v.id === vacation.id
          ? { ...v, isLiked: v.isLiked ? 0 : 1, likesCount: v.isLiked ? v.likesCount - 1 : v.likesCount + 1 }
          : v
      )
    );
    try {
      if (vacation.isLiked) {
        await axios.delete(`http://localhost:3001/api/likes/${vacation.id}`, { headers });
      } else {
        await axios.post(`http://localhost:3001/api/likes/${vacation.id}`, {}, { headers });
      }
    } catch {
      // Revert on error
      fetchVacations();
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm('Are you sure you want to delete this vacation?')) return;
    await axios.delete(`http://localhost:3001/api/vacations/${id}`, { headers });
    fetchVacations();
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  return (
    <div>
      <div className="vacations-header">
        <h1>Vacations</h1>
        {user?.role === 'admin' && (
          <button className="btn-primary" onClick={() => navigate('/vacations/add')}>
            + Add Vacation
          </button>
        )}
      </div>

      {user?.role === 'user' && (
        <div className="filter-bar">
          {(['all', 'liked', 'active', 'notStarted'] as Filter[]).map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => handleFilterChange(f)}
            >
              {f === 'all' ? 'All' : f === 'liked' ? 'Liked' : f === 'active' ? 'Active' : 'Not Started'}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <p className="loading-msg">Loading...</p>
      ) : (
        <>
          <div className="vacations-grid">
            {vacations.map(v => (
              <div key={v.id} className="vacation-card">
                <img
                  src={`http://localhost:3001/uploads/${v.imageFileName}`}
                  alt={v.destination}
                  className="card-img"
                  onError={e => {
                    (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${v.id}/400/200`;
                  }}
                />
                <div className="card-body">
                  <h2 className="card-destination">{v.destination}</h2>
                  <p className="card-dates">
                    {formatDate(v.startDate)} — {formatDate(v.endDate)}
                  </p>
                  <p className="card-description">{v.description}</p>
                  <div className="card-footer">
                    <span className="card-price">${Number(v.price).toLocaleString()}</span>

                    {user?.role === 'user' && (
                      <button
                        className={`like-btn ${v.isLiked ? 'liked' : ''}`}
                        onClick={() => handleLike(v)}
                        aria-label={v.isLiked ? 'Unlike' : 'Like'}
                      >
                        {v.isLiked ? '❤️' : '🤍'} {v.likesCount}
                      </button>
                    )}

                    {user?.role === 'admin' && (
                      <div className="admin-actions">
                        <span className="likes-count">❤️ {v.likesCount}</span>
                        <button className="btn-secondary" onClick={() => navigate(`/vacations/edit/${v.id}`)}>
                          Edit
                        </button>
                        <button className="btn-danger" onClick={() => handleDelete(v.id)}>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button className="btn-secondary" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
                ← Prev
              </button>
              <span>Page {page} of {totalPages}</span>
              <button className="btn-secondary" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

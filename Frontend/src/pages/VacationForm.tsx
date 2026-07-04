import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../AuthContext';
import '../pages/Form.css';

interface FormState {
  destination: string;
  description: string;
  startDate: string;
  endDate: string;
  price: string;
}

export default function VacationForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const { token } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<FormState>({
    destination: '', description: '', startDate: '', endDate: '', price: '',
  });
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const headers = { Authorization: `Bearer ${token}` };
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!isEdit) return;
    axios.get(`http://localhost:3001/api/vacations/${id}`, { headers }).then(({ data }) => {
      setForm({
        destination: data.destination,
        description: data.description,
        startDate: data.startDate.split('T')[0],
        endDate: data.endDate.split('T')[0],
        price: String(data.price),
      });
    });
  }, [id]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const priceNum = Number(form.price);
  const isValid =
    form.destination.trim() &&
    form.description.trim() &&
    form.startDate &&
    form.endDate &&
    form.price !== '' &&
    !isNaN(priceNum) && priceNum >= 0 && priceNum <= 10000 &&
    form.endDate >= form.startDate &&
    (!isEdit ? form.startDate >= today : true) &&
    (isEdit || image !== null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('destination', form.destination);
      formData.append('description', form.description);
      formData.append('startDate', form.startDate);
      formData.append('endDate', form.endDate);
      formData.append('price', form.price);
      if (image) formData.append('image', image);

      if (isEdit) {
        await axios.put(`http://localhost:3001/api/vacations/${id}`, formData, { headers });
      } else {
        await axios.post('http://localhost:3001/api/vacations', formData, { headers });
      }
      navigate('/vacations');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to save vacation');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-page">
      <div className="form-card" style={{ maxWidth: 520 }}>
        <h1>{isEdit ? 'Edit Vacation' : 'Add Vacation'}</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="destination">Destination</label>
            <input id="destination" name="destination" type="text"
              placeholder="e.g. Paris, France" value={form.destination} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description"
              placeholder="Describe the vacation..."
              value={form.description} onChange={handleChange}
              rows={3} style={{ padding: '0.6rem 0.75rem', borderRadius: 6, border: '1px solid #ccc', fontFamily: 'inherit', fontSize: '1rem', resize: 'vertical' }} />
          </div>

          <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input id="startDate" name="startDate" type="date"
              min={!isEdit ? today : undefined}
              value={form.startDate} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <input id="endDate" name="endDate" type="date"
              min={form.startDate || (!isEdit ? today : undefined)}
              value={form.endDate} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price ($)</label>
            <input id="price" name="price" type="number"
              min={0} max={10000} placeholder="0 – 10000"
              value={form.price} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label htmlFor="image">Cover Image {isEdit && <span style={{ color: '#999', fontWeight: 400 }}>(optional)</span>}</label>
            <input id="image" name="image" type="file" accept="image/*"
              onChange={e => setImage(e.target.files?.[0] ?? null)} />
          </div>

          {error && <p className="error-msg">{error}</p>}

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
            <button type="submit" className="btn-primary" disabled={!isValid || loading}>
              {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Vacation'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/vacations')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import api from '../utils/api';
import './Management.css';

export default function TrainerManagement() {
  const [trainers, setTrainers] = useState([]);
  const [gyms, setGyms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialization: '',
    gym: '',
    fee: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTrainers();
    fetchGyms();
  }, []);

  const fetchTrainers = async (search = '') => {
    try {
      setLoading(true);
      const url = search ? `/trainers?search=${search}` : '/trainers';
      const response = await api.get(url);
      setTrainers(response.data);
    } catch (error) {
      console.error('Error fetching trainers:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchGyms = async () => {
    try {
      const response = await api.get('/gyms');
      setGyms(response.data);
    } catch (error) {
      console.error('Error fetching gyms:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/trainers/${editingId}`, formData);
      } else {
        await api.post('/trainers', formData);
      }
      resetForm();
      fetchTrainers();
    } catch (error) {
      console.error('Error saving trainer:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/trainers/${id}`);
        fetchTrainers();
      } catch (error) {
        console.error('Error deleting trainer:', error);
      }
    }
  };

  const handleEdit = (trainer) => {
    setFormData(trainer);
    setEditingId(trainer._id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      specialization: '',
      gym: '',
      fee: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    if (e.target.value) {
      fetchTrainers(e.target.value);
    } else {
      fetchTrainers();
    }
  };

  return (
    <div className="container">
      <h1>Trainer Management</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search trainers..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Trainer'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="management-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Specialization</label>
              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Fee</label>
              <input
                type="number"
                name="fee"
                value={formData.fee}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>Gym</label>
            <select
              name="gym"
              value={formData.gym}
              onChange={handleChange}
              required
            >
              <option value="">Select a gym</option>
              {gyms.map(gym => (
                <option key={gym._id} value={gym._id}>
                  {gym.name}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-success">
            {editingId ? 'Update' : 'Add'} Trainer
          </button>
        </form>
      )}

      {loading ? (
        <div className="loading"><div className="spinner"></div></div>
      ) : (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Specialization</th>
                <th>Fee</th>
                <th>Gym</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {trainers.map(trainer => (
                <tr key={trainer._id}>
                  <td>{trainer.firstName} {trainer.lastName}</td>
                  <td>{trainer.email}</td>
                  <td>{trainer.phone}</td>
                  <td>{trainer.specialization}</td>
                  <td>${trainer.fee}</td>
                  <td>{trainer.gym?.name || 'N/A'}</td>
                  <td>{trainer.status}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleEdit(trainer)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(trainer._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

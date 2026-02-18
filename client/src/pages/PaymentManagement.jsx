import { useState, useEffect } from 'react';
import api from '../utils/api';
import './Management.css';

export default function PaymentManagement() {
  const [payments, setPayments] = useState([]);
  const [members, setMembers] = useState([]);
  const [gyms, setGyms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    member: '',
    gym: '',
    amount: '',
    month: '',
    year: new Date().getFullYear(),
    status: 'pending',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchPayments();
    fetchMembers();
    fetchGyms();
  }, []);

  const fetchPayments = async (search = '') => {
    try {
      setLoading(true);
      const url = search ? `/payments?search=${search}` : '/payments';
      const response = await api.get(url);
      setPayments(response.data);
    } catch (error) {
      console.error('Error fetching payments:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMembers = async () => {
    try {
      const response = await api.get('/members');
      setMembers(response.data);
    } catch (error) {
      console.error('Error fetching members:', error);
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
        await api.put(`/payments/${editingId}`, formData);
      } else {
        await api.post('/payments', formData);
      }
      resetForm();
      fetchPayments();
    } catch (error) {
      console.error('Error saving payment:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/payments/${id}`);
        fetchPayments();
      } catch (error) {
        console.error('Error deleting payment:', error);
      }
    }
  };

  const handleEdit = (payment) => {
    setFormData(payment);
    setEditingId(payment._id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      member: '',
      gym: '',
      amount: '',
      month: '',
      year: new Date().getFullYear(),
      status: 'pending',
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
      fetchPayments(e.target.value);
    } else {
      fetchPayments();
    }
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="container">
      <h1>Payment Management</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search payments..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Payment'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="management-form">
          <div className="form-row">
            <div className="form-group">
              <label>Member</label>
              <select
                name="member"
                value={formData.member}
                onChange={handleChange}
                required
              >
                <option value="">Select a member</option>
                {members.map(member => (
                  <option key={member._id} value={member._id}>
                    {member.firstName} {member.lastName}
                  </option>
                ))}
              </select>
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
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Amount</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Month</label>
              <select
                name="month"
                value={formData.month}
                onChange={handleChange}
                required
              >
                <option value="">Select month</option>
                {months.map((month, idx) => (
                  <option key={idx} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Year</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-success">
            {editingId ? 'Update' : 'Add'} Payment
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
                <th>Member</th>
                <th>Gym</th>
                <th>Amount</th>
                <th>Month</th>
                <th>Year</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(payment => (
                <tr key={payment._id}>
                  <td>{payment.member?.firstName} {payment.member?.lastName}</td>
                  <td>{payment.gym?.name || 'N/A'}</td>
                  <td>${payment.amount}</td>
                  <td>{payment.month}</td>
                  <td>{payment.year}</td>
                  <td>
                    <span className={`status status-${payment.status}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td>{new Date(payment.paymentDate).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleEdit(payment)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(payment._id)}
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

import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>Welcome to Gym Management System</h1>
        <p>Manage your gym, members, trainers, and payments efficiently</p>
        <div className="hero-buttons">
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
          <Link to="/register" className="btn btn-secondary">
            Register
          </Link>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>🏋️ Gym Management</h3>
          <p>Manage multiple gym locations and their details</p>
        </div>
        <div className="feature-card">
          <h3>👥 Member Management</h3>
          <p>Track members, their membership types, and status</p>
        </div>
        <div className="feature-card">
          <h3>🏃 Trainer Management</h3>
          <p>Manage trainers and their specializations</p>
        </div>
        <div className="feature-card">
          <h3>💳 Payment Management</h3>
          <p>Track member payments and billing status</p>
        </div>
      </div>
    </div>
  );
}

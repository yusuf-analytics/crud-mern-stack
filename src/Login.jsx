import { useState } from "react";
import './home.css';

function Login({ onClose, onSubmit }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.email || !form.password) {
      setError('Email dan password wajib diisi.');
      return;
    }
    onSubmit(form, setError);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>

        <div className="modal-header">
          <p className="modal-title">Login</p>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Masukkan email"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Password</label> 

            <input
              type="password"
              name="password"
              placeholder="Masukkan password"
              value={form.password} 
              onChange={handleChange}
            />
          </div>
          {error && (
            <p className="login-error">{error}</p>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-simpan" onClick={handleSubmit}> {/* ← fix */}
            Login
          </button>
        </div>

      </div>
    </div>
  );
}

export default Login;
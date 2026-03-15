import { Routes, Route, Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import './home.css';
import Login from './Login';

const initialData = [
  { id: 1, name: 'Budi Santoso', email: 'budi.santoso@gmail.com', phone: '0812-3456-7890' },
  { id: 2, name: 'Siti Rahayu',  email: 'siti.rahayu@gmail.com',  phone: '0821-9876-5432' },
  { id: 3, name: 'Ahmad Fauzi',  email: 'ahmad.fauzi@gmail.com',  phone: '0857-1122-3344' },
];

function StarBackground() {
  const stars = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      rotation: `${Math.random() * 360}deg`,
      size: `${Math.random() * 14 + 8}px`,
      opacity: Math.random() * 0.3 + 0.08,
    }));
  }, []);

  return (
    <div className="star-bg">
      {stars.map(star => (
        <i
          key={star.id}
          className="fa-solid fa-star star-icon"
          style={{
            top: star.top,
            left: star.left,
            transform: `rotate(${star.rotation})`,
            fontSize: star.size,
            opacity: star.opacity,
          }}
        />
      ))}
    </div>
  );
}

function ModalTambah({ onClose, onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      onClose();
    }, 250);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone) return;
    onSubmit(form);
    handleClose();
  };

  return (
    <div
      className={`modal-overlay ${closing ? 'modal-closing' : ''}`} 
      onClick={handleClose}
    >
      <div
        className={`modal-card ${closing ? 'modal-card-closing' : ''}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <p className="modal-title">Tambah User</p>
          <button className="modal-close" onClick={handleClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label>Nama Lengkap</label>
            <input type="text" name="name" placeholder="Masukkan nama lengkap" value={form.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="Masukkan email" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Nomor Telepon</label>
            <input type="text" name="phone" placeholder="Masukkan nomor telepon" value={form.phone} onChange={handleChange} />
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-batal" onClick={handleClose}>Batal</button>
          <button className="btn-simpan" onClick={handleSubmit}>Simpan</button>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ onLogout }) {
  const [data, setData] = useState(initialData);
  const [showModal, setShowModal] = useState(false);

  const handleTambah = (form) => {
    const newUser = {
      id: data.length + 1,
      name: form.name,
      email: form.email,
      phone: form.phone,
    };
    setData([...data, newUser]);
  };

  return (
    <div className="page">
      <StarBackground />

      {showModal && (
        <ModalTambah
          onClose={() => setShowModal(false)}
          onSubmit={handleTambah}
        />
      )}

      <div className={`card ${showModal ? 'card-blur' : ''}`}>
        <div className="card-header">
          <div className="card-header-left">
            <p className="card-title">Data Pengguna</p>
            <span className="card-badge">{data.length} users</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-tambah" onClick={() => setShowModal(true)}>
              + Tambah User
            </button>
            <button className="btn-logout" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th className="col-no">No</th>
              <th className="col-name">Nama</th>
              <th className="col-email">Email</th>
              <th className="col-phone">Telepon</th>
              <th className="col-action">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={item.id}>
                <td className="td-no">{String(index + 1).padStart(2, '0')}</td>
                <td><span className="td-name">{item.name}</span></td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td className="td-action">
                  <button className="btn-hapus">Hapus</button>
                  <button className="btn-edit">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="card-footer">
          <span className="footer-text">
            Menampilkan {data.length} dari {data.length} data
          </span>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (form, setError) => {
    if (form.email === "admin@gmail.com" && form.password === "admin123") {
      setIsLoggedIn(true);
    } else {
      setError('Email atau password salah!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <>
      {isLoggedIn
        ? <Dashboard onLogout={handleLogout} />
        : <Login onClose={() => {}} onSubmit={handleLogin} />
      }
    </>
  );
}

export default App;
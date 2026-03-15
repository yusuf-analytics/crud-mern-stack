import { useState, useMemo, useEffect } from 'react';
import './home.css';
import Login from './Login';
import { loginAPI, getUsersAPI, createUserAPI, deleteUserAPI, updateUserAPI } from './api';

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

// Modal Tambah
function ModalTambah({ onClose, onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => onClose(), 250);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone || !form.password) return;
    onSubmit(form);
    handleClose();
  };

  return (
    <div className={`modal-overlay ${closing ? 'modal-closing' : ''}`} onClick={handleClose}>
      <div className={`modal-card ${closing ? 'modal-card-closing' : ''}`} onClick={e => e.stopPropagation()}>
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
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Masukkan password" value={form.password} onChange={handleChange} />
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

// Modal Edit
function ModalEdit({ user, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: user.name, email: user.email, phone: user.phone });
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => onClose(), 250);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone) return;
    onSubmit(user.id, form);
    handleClose();
  };

  return (
    <div className={`modal-overlay ${closing ? 'modal-closing' : ''}`} onClick={handleClose}>
      <div className={`modal-card ${closing ? 'modal-card-closing' : ''}`} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <p className="modal-title">Edit Pengguna</p>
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

// Modal Konfirmasi Hapus
function ModalHapus({ user, onClose, onConfirm }) {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => onClose(), 250);
  };

  const handleConfirm = () => {
    onConfirm(user.id);
    handleClose();
  };

  return (
    <div className={`modal-overlay ${closing ? 'modal-closing' : ''}`} onClick={handleClose}>
      <div className={`modal-card modal-card-sm ${closing ? 'modal-card-closing' : ''}`} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <p className="modal-title">Hapus Pengguna</p>
          <button className="modal-close" onClick={handleClose}>✕</button>
        </div>
        <div className="modal-body">
          <p className="modal-confirm-text">
            Apakah kamu yakin ingin menghapus <strong>{user.name}</strong>? Tindakan ini tidak bisa dibatalkan.
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn-batal" onClick={handleClose}>Batal</button>
          <button className="btn-hapus-confirm" onClick={handleConfirm}>Hapus</button>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ onLogout }) {
  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [hapusUser, setHapusUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const anyModalOpen = showModal || editUser || hapusUser;

  useEffect(() => {
    const fetchUsers = async () => {
      const users = await getUsersAPI();
      setData(users);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const handleTambah = async (form) => {
    const result = await createUserAPI(form);
    if (result.user) {
      setData([...data, result.user]);
    }
  };

  const handleEdit = async (id, form) => {
    const result = await updateUserAPI(id, form);
    if (result.user) {
      setData(data.map(item => item.id === id ? result.user : item));
    }
  };

  const handleHapus = async (id) => {
    await deleteUserAPI(id);
    setData(data.filter(item => item.id !== id));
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

      {editUser && (
        <ModalEdit
          user={editUser}
          onClose={() => setEditUser(null)}
          onSubmit={handleEdit}
        />
      )}

      {hapusUser && (
        <ModalHapus
          user={hapusUser}
          onClose={() => setHapusUser(null)}
          onConfirm={handleHapus}
        />
      )}

      <div className={`card ${anyModalOpen ? 'card-blur' : ''}`}>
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
            {loading ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                  Memuat data...
                </td>
              </tr>
            ) : (
              data.map((item, index) => (
                <tr key={item.id}>
                  <td className="td-no">{String(index + 1).padStart(2, '0')}</td>
                  <td><span className="td-name">{item.name}</span></td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td className="td-action">
                    <button className="btn-hapus" onClick={() => setHapusUser(item)}>Hapus</button>
                    <button className="btn-edit" onClick={() => setEditUser(item)}>Edit</button>
                  </td>
                </tr>
              ))
            )}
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

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = async (form, setError) => {
    const result = await loginAPI(form.email, form.password);
    if (result.token) {
      localStorage.setItem('token', result.token);
      setIsLoggedIn(true);
    } else {
      setError(result.message || 'Email atau password salah!');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
  };

  return (
    <>
      {isLoggedIn
        ? <Dashboard onLogout={handleLogout} />
        : <Login onClose={() => { }} onSubmit={handleLogin} />
      }
    </>
  );
}

export default App;
import React, { useState, useEffect } from 'react';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); // Guardamos quién inició sesión
  const [usuarios, setUsuarios] = useState([]);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [usuarioForm, setUsuarioForm] = useState({ id: '', username: '', password: '', nombre: '', email: '', rol: 'USER' });
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState('');

  const API_URL = 'http://localhost:8080/api/usuarios';

  const fetchUsuarios = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setUsuarios(data);
      }
    } catch (err) {
      console.error("Error al conectar con el backend:", err);
    }
  };

  useEffect(() => { fetchUsuarios(); }, []);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const userFound = usuarios.find(u => u.username === loginForm.username && u.password === loginForm.password);
    if (userFound) {
      setCurrentUser(userFound);
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Credenciales incorrectas');
    }
  };

  const handleUsuarioSubmit = async (e) => {
    e.preventDefault();
    const method = isEditing ? 'PUT' : 'POST';
    const url = isEditing ? `${API_URL}/${usuarioForm.id}` : API_URL;
    try {
      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(usuarioForm)
      });
      if (response.ok) { fetchUsuarios(); resetForm(); }
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar usuario?")) {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchUsuarios();
    }
  };

  const resetForm = () => {
    setUsuarioForm({ id: '', username: '', password: '', nombre: '', email: '', rol: 'USER' });
    setIsEditing(false);
  };

  // --- INTERFAZ ---
  if (!isLoggedIn) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f8fafc' }}>
        <form onSubmit={handleLoginSubmit} style={{ background: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '320px' }}>
          <h2 style={{ textAlign: 'center', color: '#1e293b' }}>Login</h2>
          <input placeholder="Usuario" style={{ width: '100%', padding: '10px', margin: '10px 0' }} onChange={e => setLoginForm({...loginForm, username: e.target.value})} />
          <input type="password" placeholder="Contraseña" style={{ width: '100%', padding: '10px', margin: '10px 0' }} onChange={e => setLoginForm({...loginForm, password: e.target.value})} />
          <button type="submit" style={{ width: '100%', padding: '10px', background: '#0284c7', color: 'white', border: 'none', borderRadius: '6px' }}>Ingresar</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ padding: '0', fontFamily: 'sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <header style={{ background: '#fff', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', alignItems: 'center' }}>
        <h1 style={{ fontSize: '18px', color: '#1e293b' }}>Bienvenido, {currentUser.nombre}</h1>
        <button onClick={() => setIsLoggedIn(false)} style={{ padding: '8px 16px', background: '#e2e8f0', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Salir</button>
      </header>

      <main style={{ padding: '40px', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px' }}>
        
        {/* Solo ADMIN ve el formulario */}
        {currentUser.rol === 'ADMIN' && (
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
            <h3>{isEditing ? 'Editar Usuario' : 'Nuevo Usuario'}</h3>
            <form onSubmit={handleUsuarioSubmit}>
              <input placeholder="Username" style={{ width: '100%', padding: '8px', marginBottom: '10px' }} value={usuarioForm.username} onChange={e => setUsuarioForm({...usuarioForm, username: e.target.value})} />
              <input type="password" placeholder="Password" style={{ width: '100%', padding: '8px', marginBottom: '10px' }} value={usuarioForm.password} onChange={e => setUsuarioForm({...usuarioForm, password: e.target.value})} />
              <input placeholder="Nombre" style={{ width: '100%', padding: '8px', marginBottom: '10px' }} value={usuarioForm.nombre} onChange={e => setUsuarioForm({...usuarioForm, nombre: e.target.value})} />
              <input placeholder="Email" style={{ width: '100%', padding: '8px', marginBottom: '10px' }} value={usuarioForm.email} onChange={e => setUsuarioForm({...usuarioForm, email: e.target.value})} />
              <select style={{ width: '100%', padding: '8px', marginBottom: '10px' }} value={usuarioForm.rol} onChange={e => setUsuarioForm({...usuarioForm, rol: e.target.value})}>
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
              <button type="submit" style={{ width: '100%', padding: '10px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px' }}>Guardar</button>
            </form>
          </div>
        )}

        <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <h3>Listado de Usuarios</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                <th>ID</th><th>Username</th><th>Nombre</th><th>Rol</th>{currentUser.rol === 'ADMIN' && <th>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {usuarios.map(u => (
                <tr key={u.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px' }}>{u.id}</td>
                  <td>{u.username}</td>
                  <td>{u.nombre}</td>
                  <td>{u.rol}</td>
                  {currentUser.rol === 'ADMIN' && (
                    <td style={{ display: 'flex', gap: '5px' }}>
                      <button onClick={() => { setUsuarioForm(u); setIsEditing(true); }} style={{ background: '#f59e0b', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>Editar</button>
                      <button onClick={() => handleDelete(u.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>Borrar</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default App;
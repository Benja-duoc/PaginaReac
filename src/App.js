import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CustomButton from './components/CustomButton';
import Home from './pages/Home';
import Servicios from './pages/Servicios';
import Galeria from './pages/Galeria';
import Reservas from './pages/Reservas';
import Contacto from './pages/Contacto';
import './styles/style.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [paginaActual, setPaginaActual] = useState('inicio');

  const handleLogin = (username, password) => {
    if (username === 'admin' && password === '1234') {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPaginaActual('inicio');
  };

  const renderPagina = () => {
    switch (paginaActual) {
      case 'servicios':
        return <Servicios />;
      case 'galeria':
        return <Galeria />;
      case 'reservas':
        return <Reservas />;
      case 'contacto':
        return <Contacto />;
      default:
        return <Home />;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="login-page">
        <div className="login-container">
          <h2>BARBERÍA LA 34</h2>
          <LoginForm onLogin={handleLogin} />
          <p className="login-credentials">
            Usuario: admin | Contraseña: 1234
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar onLogout={handleLogout} onNavigate={setPaginaActual} paginaActual={paginaActual} />
      <main>
        {renderPagina()}
      </main>
    </div>
  );
}

// Componente de Login
function LoginForm({ onLogin }) {
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const username = formData.get('username');
    const password = formData.get('password');
    
    if (onLogin(username, password)) {
      setError('');
    } else {
      setError('Usuario o contraseña incorrectos');
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label htmlFor="username">Usuario</label>
        <input 
          type="text" 
          id="username" 
          name="username"
          placeholder="Ingresa tu usuario" 
          required 
        />
      </div>
      <div className="input-group">
        <label htmlFor="password">Contraseña</label>
        <input 
          type="password" 
          id="password" 
          name="password"
          placeholder="Ingresa tu contraseña" 
          required 
        />
      </div>
      <CustomButton type="submit" variant="primary">
        Ingresar
      </CustomButton>
      {error && <p className="error-message">{error}</p>}
    </form>
  );
}

export default App;
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { traducirError } from '../firebase/errores';

function Registro() {
  const { registrar } = useAuth();
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();

    if (!nombre.trim()) {
      setError('Escribí tu nombre.');
      return;
    }

    setError('');
    setEnviando(true);

    try {
      await registrar(nombre.trim(), email, password);
      navigate('/');
    } catch (err) {
      setError(traducirError(err.code));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="catalogo">
      <h2 className="titulo">Crear cuenta</h2>

      <form className="formulario" onSubmit={enviar}>
        <label className="campo">
          Nombre
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </label>

        <label className="campo">
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>

        <label className="campo">
          Contraseña (mínimo 6 caracteres)
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="boton" disabled={enviando}>
          {enviando ? 'Creando cuenta...' : 'Crear cuenta'}
        </button>
      </form>

      <p>
        ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
      </p>
    </main>
  );
}

export default Registro;
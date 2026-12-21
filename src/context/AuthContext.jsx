import { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase/config';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargandoUsuario, setCargandoUsuario] = useState(true);

  useEffect(() => {
    const dejarDeEscuchar = onAuthStateChanged(auth, (usuarioActual) => {
      setUsuario(usuarioActual);
      setCargandoUsuario(false);
    });
    return dejarDeEscuchar;
  }, []);

  async function registrar(nombre, email, password) {
    const credencial = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credencial.user, { displayName: nombre });
    setUsuario({ ...credencial.user, displayName: nombre });
  }

  function iniciarSesion(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function cerrarSesion() {
    return signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{ usuario, cargandoUsuario, registrar, iniciarSesion, cerrarSesion }}
    >
      {children}
    </AuthContext.Provider>
  );
}
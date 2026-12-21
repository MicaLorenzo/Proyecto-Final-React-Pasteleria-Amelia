export function traducirError(codigo) {
  const mensajes = {
    'auth/invalid-email': 'El email no es válido.',
    'auth/missing-password': 'Escribí una contraseña.',
    'auth/weak-password': 'La contraseña tiene que tener al menos 6 caracteres.',
    'auth/email-already-in-use': 'Ya existe una cuenta con ese email.',
    'auth/invalid-credential': 'El email o la contraseña no son correctos.',
    'auth/too-many-requests': 'Demasiados intentos. Esperá unos minutos.',
    'auth/network-request-failed': 'No hay conexión. Revisá tu internet.',
  };

  return mensajes[codigo] || 'Ocurrió un error. Probá de nuevo.';
}
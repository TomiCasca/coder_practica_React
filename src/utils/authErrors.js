// Traduce los códigos de error de Firebase Auth a mensajes para el usuario
const messages = {
  'auth/invalid-email': 'El email no tiene un formato válido.',
  'auth/missing-password': 'Ingresá tu contraseña.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email. Probá iniciar sesión.',
  'auth/invalid-credential': 'Email o contraseña incorrectos.',
  'auth/user-not-found': 'Email o contraseña incorrectos.',
  'auth/wrong-password': 'Email o contraseña incorrectos.',
  'auth/too-many-requests': 'Demasiados intentos. Esperá un momento y volvé a probar.',
  'auth/network-request-failed': 'Sin conexión. Revisá tu internet.'
}

export const getAuthErrorMessage = (error) =>
  messages[error?.code] ?? 'No pudimos completar la operación. Intentá de nuevo.'

import { createContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth'
import { auth } from '../firebase/config'

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null)

export function AuthProvider ({ children }) {
  const [user, setUser] = useState(null)
  // true hasta que Firebase nos diga si hay una sesión guardada
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setChecking(false)
    })
    return unsubscribe
  }, [])

  const register = async ({ name, email, password }) => {
    const { user: newUser } = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(newUser, { displayName: name })
    // onAuthStateChanged ya se disparó antes del nombre: actualizamos para que se vea
    setUser({ ...newUser, displayName: name })
  }

  const login = ({ email, password }) => signInWithEmailAndPassword(auth, email, password)

  const logout = () => signOut(auth)

  const value = { user, checking, register, login, logout }

  return (
    <AuthContext value={value}>
      {children}
    </AuthContext>
  )
}

import { addDoc, collection, doc, getDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

// Guarda la orden en la colección `orders` y devuelve el ID que genera Firestore
export const createOrder = async ({ buyer, cart, total }) => {
  const order = {
    buyer,
    items: cart.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
    total,
    createdAt: serverTimestamp()
  }

  const docRef = await addDoc(collection(db, 'orders'), order)
  return docRef.id
}

export const getOrderById = async (id) => {
  const snapshot = await getDoc(doc(db, 'orders', id))
  if (!snapshot.exists()) return null
  return { id: snapshot.id, ...snapshot.data() }
}

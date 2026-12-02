import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase/config'

const productsRef = collection(db, 'products')

// Destacados primero y después por precio
const sortProducts = (products) =>
  [...products].sort((a, b) => Number(b.featured) - Number(a.featured) || a.price - b.price)

export const getProducts = async (category) => {
  const q = category ? query(productsRef, where('category', '==', category)) : productsRef
  const snapshot = await getDocs(q)
  const products = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
  return sortProducts(products)
}

export const getProductById = async (id) => {
  const snapshot = await getDoc(doc(db, 'products', id))
  if (!snapshot.exists()) return null
  return { id: snapshot.id, ...snapshot.data() }
}

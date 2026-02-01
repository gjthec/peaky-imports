
import { db } from '../firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  onSnapshot 
} from 'firebase/firestore';
import { Product, Category } from '../types';

export const productsRef = collection(db, 'products');
export const categoriesRef = collection(db, 'categories');

// Listeners em tempo real
export const subscribeProducts = (callback: (products: Product[]) => void) => {
  return onSnapshot(query(productsRef, orderBy('name')), (snapshot) => {
    const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    callback(products);
  });
};

export const subscribeCategories = (callback: (categories: Category[]) => void) => {
  return onSnapshot(query(categoriesRef, orderBy('name')), (snapshot) => {
    const categories = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category));
    callback(categories);
  });
};

// Escrita
export const addProduct = async (product: Omit<Product, 'id'>) => {
  return await addDoc(productsRef, product);
};

export const addCategory = async (category: Omit<Category, 'id'>) => {
  return await addDoc(categoriesRef, category);
};

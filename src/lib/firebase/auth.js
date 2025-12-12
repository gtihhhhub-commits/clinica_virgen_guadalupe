// Ruta: src/lib/firebase/auth.js
/**
 * Auth utilities - Funciones auxiliares para autenticación
 * No contiene lógica de negocio (eso está en AuthService)
 */

import { getAuthInstance } from './config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';

/**
 * Crea una nueva cuenta de usuario en Firebase Auth
 * @param {string} email
 * @param {string} password
 * @returns {Promise<any>}
 */
export async function createAuthUser(email, password) {
  const auth = getAuthInstance();
  return await createUserWithEmailAndPassword(auth, email, password);
}

/**
 * Inicia sesión con email y contraseña
 * @param {string} email
 * @param {string} password
 * @returns {Promise<any>}
 */
export async function loginWithEmail(email, password) {
  const auth = getAuthInstance();
  return await signInWithEmailAndPassword(auth, email, password);
}

/**
 * Cierra sesión
 * @returns {Promise<void>}
 */
export async function logout() {
  const auth = getAuthInstance();
  return await signOut(auth);
}

/**
 * Observa cambios en el estado de autenticación
 * @param {(user:any|null) => void} callback
 * @returns {Function} unsubscribe
 */
export function onAuthChange(callback) {
  const auth = getAuthInstance();
  return onAuthStateChanged(auth, callback);
}

/**
 * Obtiene el usuario actual autenticado
 * @returns {any|null}
 */
export function getCurrentUser() {
  const auth = getAuthInstance();
  return auth.currentUser;
}

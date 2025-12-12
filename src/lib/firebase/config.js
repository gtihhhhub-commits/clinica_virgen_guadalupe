// Ruta: src/lib/firebase/config.js
/**
 * Firebase Configuration & Singleton Pattern
 * Inicializa Firebase una única vez y exporta instancias globales
 */

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// TODO: Reemplaza con tu configuración de Firebase
const firebaseConfig = {

  apiKey: "AIzaSyCP7Lqb8BPk7cJ0cBQ3vk0mG3-5rNCe0aM",

  authDomain: "clinica-virgen-guadalupe.firebaseapp.com",

  projectId: "clinica-virgen-guadalupe",

  storageBucket: "clinica-virgen-guadalupe.firebasestorage.app",

  messagingSenderId: "645903725302",

  appId: "1:645903725302:web:c5925ff3577a54a490b2d7"

};


// Singleton: Firebase se inicializa solo una vez
/** @type {any|null} */
let firebaseApp = null;
/** @type {any|null} */
let db = null;
/** @type {any|null} */
let auth = null;

/**
 * Obtiene la instancia de Firebase App
 */
export function getFirebaseApp() {
  if (!firebaseApp) {
    firebaseApp = initializeApp(firebaseConfig);
  }
  return firebaseApp;
}

/**
 * Obtiene la instancia de Firestore
 */
export function getFirestoreDb() {
  if (!db) {
    const app = getFirebaseApp();
    db = getFirestore(app);
  }
  return db;
}

/**
 * Obtiene la instancia de Auth
 */
export function getAuthInstance() {
  if (!auth) {
    const app = getFirebaseApp();
    auth = getAuth(app);
  }
  return auth;
}

export default {
  getFirebaseApp,
  getFirestoreDb,
  getAuthInstance
};

// Ruta: src/lib/repositories/DoctoraRepository.js
/**
 * Repository: Doctora
 * Maneja CRUD de doctoras en Firestore
 * SOLID: Solo responsable de persistencia, sin lógica de negocio
 */

import { getFirestoreDb } from '../firebase/config.js';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  addDoc,
  updateDoc,
  deleteDoc,
  setDoc
} from 'firebase/firestore';
import { Doctora } from '../models/Doctora.js';

const COLLECTION = 'doctoras';

/**
 * Crea una nueva doctora en Firestore
 * @param {Doctora} doctora
 * @returns {Promise<string>} ID generado
 */
export async function createDoctora(doctora) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, doctora.id);
  
  await setDoc(docRef, doctora.toJSON());
  return doctora.id;
}

/**
 * Obtiene una doctora por ID
 * @param {string} id
 * @returns {Promise<Doctora|null>}
 */
export async function getDoctoraById(id) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) return null;

  const data = docSnap.data();
  return new Doctora(/** @type {any} */({ ...data, id: docSnap.id }));
}

/**
 * Obtiene una doctora por código de colegiado
 * @param {string} colegiado
 * @returns {Promise<Doctora|null>}
 */
export async function getDoctoraByCode(colegiado) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const q = query(colRef, where('colegiado', '==', colegiado));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) return null;

  const doc = querySnapshot.docs[0];
  const data = doc.data();
  return new Doctora(/** @type {any} */({ ...data, id: doc.id }));
}

/**
 * Obtiene una doctora por correo
 * @param {string} email
 * @returns {Promise<Doctora|null>}
 */
export async function getDoctoraByEmail(email) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const q = query(colRef, where('email', '==', email));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) return null;

  const doc = querySnapshot.docs[0];
  const data = doc.data();
  return new Doctora(/** @type {any} */({ ...data, id: doc.id }));
}

/**
 * Obtiene todas las doctoras activas
 * @returns {Promise<Doctora[]>}
 */
export async function getDoctoriasActivas() {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const q = query(colRef, where('activa', '==', true));
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return new Doctora(/** @type {any} */({ ...data, id: doc.id }));
  });
}

/**
 * Obtiene todas las doctoras
 * @returns {Promise<Doctora[]>}
 */
export async function getAllDoctoras() {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const querySnapshot = await getDocs(colRef);

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return new Doctora(/** @type {any} */({ ...data, id: doc.id }));
  });
}

/**
 * Actualiza una doctora
 * @param {string} id
 * @param {Partial<Doctora>} data
 * @returns {Promise<void>}
 */
export async function updateDoctora(id, data) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, id);
  
  const { id: _, ...updateData } = data;
  
  await updateDoc(docRef, updateData);
}

/**
 * Elimina una doctora
 * @param {string} id
 * @returns {Promise<void>}
 */
export async function deleteDoctora(id) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, id);
  await deleteDoc(docRef);
}

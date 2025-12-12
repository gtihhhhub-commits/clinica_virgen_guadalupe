// Ruta: src/lib/repositories/PacienteRepository.js
/**
 * Repository: Paciente
 * Maneja CRUD de pacientes en Firestore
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
import { Paciente } from '../models/Paciente.js';

const COLLECTION = 'pacientes';

/**
 * Crea un nuevo paciente en Firestore
 * @param {Paciente} paciente
 * @returns {Promise<string>} ID generado
 */
export async function createPaciente(paciente) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, paciente.id);
  
  await setDoc(docRef, paciente.toJSON());
  return paciente.id;
}

/**
 * Obtiene un paciente por ID
 * @param {string} id
 * @returns {Promise<Paciente|null>}
 */
export async function getPacienteById(id) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) return null;

  const data = docSnap.data();
  return new Paciente(/** @type {any} */({ ...data, id: docSnap.id }));
}

/**
 * Obtiene un paciente por DNI
 * @param {string} dni
 * @returns {Promise<Paciente|null>}
 */
export async function getPacienteByDNI(dni) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const q = query(colRef, where('dni', '==', dni));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) return null;

  const doc = querySnapshot.docs[0];
  const data = doc.data();
  return new Paciente(/** @type {any} */({ ...data, id: doc.id }));
}

/**
 * Obtiene un paciente por correo
 * @param {string} correo
 * @returns {Promise<Paciente|null>}
 */
export async function getPacienteByEmail(correo) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const q = query(colRef, where('correo', '==', correo));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) return null;

  const doc = querySnapshot.docs[0];
  const data = doc.data();
  return new Paciente(/** @type {any} */({ ...data, id: doc.id }));
}

/**
 * Obtiene todos los pacientes
 * @returns {Promise<Paciente[]>}
 */
export async function getAllPacientes() {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const querySnapshot = await getDocs(colRef);

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return new Paciente(/** @type {any} */({ ...data, id: doc.id }));
  });
}

/**
 * Actualiza un paciente
 * @param {string} id
 * @param {Partial<Paciente>} data - Datos a actualizar
 * @returns {Promise<void>}
 */
export async function updatePaciente(id, data) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, id);
  
  // Remove id from data if present (it shouldn't be updated)
  const { id: _, ...updateData } = data;
  
  await updateDoc(docRef, updateData);
}

/**
 * Elimina un paciente
 * @param {string} id
 * @returns {Promise<void>}
 */
export async function deletePaciente(id) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, id);
  await deleteDoc(docRef);
}

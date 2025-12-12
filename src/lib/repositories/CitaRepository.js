// Ruta: src/lib/repositories/CitaRepository.js
/**
 * Repository: Cita
 * Maneja CRUD de citas en Firestore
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
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { Cita } from '../models/Cita.js';

const COLLECTION = 'citas';

/**
 * Crea una nueva cita en Firestore
 * @param {Cita} cita
 * @returns {Promise<string>} ID generado
 */
export async function createCita(cita) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  
  const docRef = await addDoc(colRef, cita.toJSON());
  return docRef.id;
}

/**
 * Obtiene una cita por ID
 * @param {string} id
 * @returns {Promise<Cita|null>}
 */
export async function getCitaById(id) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) return null;

  const data = docSnap.data();
  return new Cita(/** @type {any} */({ ...data, id: docSnap.id }));
}

/**
 * Obtiene todas las citas de un paciente
 * @param {string} pacienteId
 * @returns {Promise<Cita[]>}
 */
export async function getCitasByPaciente(pacienteId) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const q = query(
    colRef,
    where('pacienteId', '==', pacienteId),
    orderBy('fecha', 'desc')
  );
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return new Cita(/** @type {any} */({ ...data, id: doc.id }));
  });
}

/**
 * Obtiene todas las citas de una doctora
 * @param {string} doctoraId
 * @returns {Promise<Cita[]>}
 */
export async function getCitasByDoctora(doctoraId) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const q = query(
    colRef,
    where('doctoraId', '==', doctoraId),
    orderBy('fecha', 'desc')
  );
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return new Cita(/** @type {any} */({ ...data, id: doc.id }));
  });
}

/**
 * Obtiene citas pendientes de una doctora
 * @param {string} doctoraId
 * @returns {Promise<Cita[]>}
 */
export async function getCitasPendientesByDoctora(doctoraId) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);
  const q = query(
    colRef,
    where('doctoraId', '==', doctoraId),
    where('estado', '==', 'pendiente'),
    orderBy('fecha', 'asc')
  );
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return new Cita(/** @type {any} */({ ...data, id: doc.id }));
  });
}

/**
 * Obtiene citas de una fecha específica para una doctora
 * @param {string} doctoraId
 * @param {Date} fecha
 * @returns {Promise<Cita[]>}
 */
export async function getCitasByDoctoraAndFecha(doctoraId, fecha) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);

  // Normalizar fecha a inicio del día
  const fechaInicio = new Date(fecha);
  fechaInicio.setHours(0, 0, 0, 0);

  // Fin del día
  const fechaFin = new Date(fecha);
  fechaFin.setHours(23, 59, 59, 999);

  const q = query(
    colRef,
    where('doctoraId', '==', doctoraId),
    where('fecha', '>=', fechaInicio),
    where('fecha', '<=', fechaFin),
    orderBy('fecha', 'asc')
  );
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return new Cita(/** @type {any} */({ ...data, id: doc.id }));
  });
}

/**
 * Obtiene todas las citas confirmadas de una fecha
 * @param {Date} fecha
 * @param {string} doctoraId - Filtro opcional por doctora
 * @returns {Promise<Cita[]>}
 */
/**
 * @param {Date} fecha
 * @param {string|undefined} doctoraId
 */
export async function getCitasConfirmadasByFecha(fecha, doctoraId = undefined) {
  const db = getFirestoreDb();
  const colRef = collection(db, COLLECTION);

  const fechaInicio = new Date(fecha);
  fechaInicio.setHours(0, 0, 0, 0);

  const fechaFin = new Date(fecha);
  fechaFin.setHours(23, 59, 59, 999);

  let q;
  if (doctoraId) {
    q = query(
      colRef,
      where('doctoraId', '==', doctoraId),
      where('estado', '==', 'confirmada'),
      where('fecha', '>=', fechaInicio),
      where('fecha', '<=', fechaFin),
      orderBy('fecha', 'asc')
    );
  } else {
    q = query(
      colRef,
      where('estado', '==', 'confirmada'),
      where('fecha', '>=', fechaInicio),
      where('fecha', '<=', fechaFin),
      orderBy('fecha', 'asc')
    );
  }

  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => {
    const data = doc.data();
    return new Cita(/** @type {any} */({ ...data, id: doc.id }));
  });
}

/**
 * Actualiza una cita
 * @param {string} id
 * @param {Partial<Cita>} data
 * @returns {Promise<void>}
 */
export async function updateCita(id, data) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, id);
  
  const { id: _, ...updateData } = data;
  
  // Actualizar fecha de modificación
  updateData.fechaActualizacion = new Date();
  
  await updateDoc(docRef, updateData);
}

/**
 * Elimina una cita
 * @param {string} id
 * @returns {Promise<void>}
 */
export async function deleteCita(id) {
  const db = getFirestoreDb();
  const docRef = doc(db, COLLECTION, id);
  await deleteDoc(docRef);
}

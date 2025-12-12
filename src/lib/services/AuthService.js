// Ruta: src/lib/services/AuthService.js
/**
 * Service: Autenticación
 * Lógica de login, registro y gestión de sesiones
 * Desacoplado de Firebase: usa repositorios y funciones de auth
 */

import * as authUtils from '../firebase/auth.js';
import * as PacienteRepo from '../repositories/PacienteRepository.js';
import * as DoctoraRepo from '../repositories/DoctoraRepository.js';
import { Paciente } from '../models/Paciente.js';
import { Doctora } from '../models/Doctora.js';
import { validarPaciente, validarDoctora, validarPassword } from '../utils/validators.js';

/**
 * Registra un nuevo paciente
 * @param {Object} datos
 * @param {string} datos.nombres
 * @param {string} datos.apellidos
 * @param {string} datos.dni
 * @param {string} datos.telefono
 * @param {string} datos.correo
 * @param {string} datos.password
 * @param {Date|string} [datos.fechaNacimiento]
 * @param {string} [datos.direccion]
 * @param {string} [datos.ciudad]
 * @returns {Promise<Paciente>}
 */
export async function registrarPaciente(datos) {
  // Validar datos
  const validacion = validarPaciente(datos);
  if (!validacion?.valido) {
    throw new Error(validacion?.errores?.join(', ') || 'Datos inválidos');
  }

  if (!validarPassword(datos.password)) {
    throw new Error('La contraseña debe tener al menos 6 caracteres');
  }

  // Crear usuario en Firebase Auth PRIMERO
  const userCredential = await authUtils.createAuthUser(datos.correo, datos.password);

  // Crear documento de paciente en Firestore
  const paciente = new Paciente({
    id: userCredential.user.uid,
    nombres: datos.nombres,
    apellidos: datos.apellidos,
    dni: datos.dni,
    telefono: datos.telefono,
    correo: datos.correo,
    fechaNacimiento: datos?.fechaNacimiento
      ? typeof datos.fechaNacimiento === 'string'
        ? new Date(datos.fechaNacimiento)
        : datos.fechaNacimiento
      : undefined,
    direccion: datos?.direccion || '',
  });

  await PacienteRepo.createPaciente(paciente);

  return paciente;
}

/**
 * Registra una nueva doctora (solo con datos - no crea Auth user)
 * @param {Object} datos
 * @param {string} datos.nombre
 * @param {string} datos.apellido
 * @param {string} datos.email
 * @param {string} datos.especialidad
 * @param {string} datos.colegiado
 * @param {string} datos.password
 * @param {string} [datos.bio]
 * @returns {Promise<Doctora>}
 */
export async function registrarDoctora(datos) {
  // Validar datos
  const validacion = validarDoctora(datos);
  if (!validacion?.valido) {
    throw new Error(validacion?.errores?.join(', ') || 'Datos inválidos');
  }

  if (!validarPassword(datos.password)) {
    throw new Error('La contraseña debe tener al menos 6 caracteres');
  }

  // Crear usuario en Firebase Auth PRIMERO
  const userCredential = await authUtils.createAuthUser(datos.email, datos.password);

  // Crear documento de doctora en Firestore
  const doctora = new Doctora({
    id: userCredential.user.uid,
    nombre: datos.nombre,
    apellido: datos.apellido,
    email: datos.email,
    especialidad: datos.especialidad,
    colegiado: datos.colegiado,
    bio: datos.bio || '',
    activa: true
  });

  await DoctoraRepo.createDoctora(doctora);

  return doctora;
}

/**
 * Login de paciente
 * @param {string} correo
 * @param {string} password
 * @returns {Promise<Paciente>}
 */
export async function loginPaciente(correo, password) {
  if (!correo || !password) {
    throw new Error('Correo y contraseña son requeridos');
  }

  try {
    // Autenticarse en Firebase
    await authUtils.loginWithEmail(correo, password);

    // Obtener datos del paciente
    const paciente = await PacienteRepo.getPacienteByEmail(correo);
    if (!paciente) {
      throw new Error('No se encontraron datos del paciente');
    }

    return paciente;
  } catch (err) {
    const e = /** @type {any} */ (err);
    if (e && e.code === 'auth/invalid-credential') {
      throw new Error('Correo o contraseña incorrectos');
    }
    throw err;
  }
}

/**
 * Login de doctora
 * @param {string} codigo - Código de colegiado
 * @param {string} password
 * @returns {Promise<Doctora>}
 */
export async function loginDoctora(codigo, password) {
  if (!codigo || !password) {
    throw new Error('Código de colegiado y contraseña son requeridos');
  }

  // Obtener doctora por código
  const doctora = await DoctoraRepo.getDoctoraByCode(codigo);
  if (!doctora) {
    throw new Error('Código de colegiado no encontrado');
  }

  try {
    // Autenticarse con el email de la doctora
    await authUtils.loginWithEmail(doctora.email, password);
    return doctora;
  } catch (err) {
    const e = /** @type {any} */ (err);
    if (e && e.code === 'auth/invalid-credential') {
      throw new Error('Contraseña incorrecta');
    }
    throw err;
  }
}

/**
 * Obtiene el usuario actual autenticado
 * @returns {Object|null} { uid, email, tipo: 'paciente'|'doctora' }
 */
export function getCurrentUser() {
  const user = authUtils.getCurrentUser();
  if (!user) return null;

  return {
    uid: user.uid,
    email: user.email
  };
}

/**
 * Cierra la sesión
 * @returns {Promise<void>}
 */
export async function logout() {
  return await authUtils.logout();
}

/**
 * Observa cambios de autenticación
 * @param {(user:any|null) => void} callback
 * @returns {Function} unsubscribe
 */
export function onAuthChange(callback) {
  return authUtils.onAuthChange(callback);
}

/**
 * Obtiene el tipo de usuario (paciente o doctora)
 * @param {string} userId
 * @returns {Promise<'paciente'|'doctora'|null>}
 */
export async function obtenerTipoUsuario(userId) {
  try {
    // Intentar obtener como paciente
    const paciente = await PacienteRepo.getPacienteById(userId);
    if (paciente) return 'paciente';

    // Intentar obtener como doctora
    const doctora = await DoctoraRepo.getDoctoraById(userId);
    if (doctora) return 'doctora';

    return null;
  } catch {
    return null;
  }
}

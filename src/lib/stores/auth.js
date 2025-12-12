// Ruta: src/lib/stores/auth.js
/**
 * Auth Store - Estado global de autenticación
 * Usa Svelte stores para persistencia de sesión
 */

import { writable, derived } from 'svelte/store';
import * as AuthService from '../services/AuthService.js';
import * as PacienteRepo from '../repositories/PacienteRepository.js';
import * as DoctoraRepo from '../repositories/DoctoraRepository.js';

/**
 * @type {import('svelte/store').Writable<{user: any|null, tipo: 'paciente'|'doctora'|null, loading: boolean, error: string|null}>}
 */
export const authStore = writable({
  user: null,
  tipo: null,
  loading: true,
  error: null
});

/**
 * Inicializa el observador de autenticación
 */
export function initAuthListener() {
  const unsubscribe = AuthService.onAuthChange(
    /** @param {any|null} firebaseUser */
    async (firebaseUser) => {
    if (firebaseUser) {
      // Usuario autenticado
      const tipo = await AuthService.obtenerTipoUsuario(firebaseUser.uid);
      let userData = null;

      if (tipo === 'paciente') {
        userData = await PacienteRepo.getPacienteById(firebaseUser.uid);
      } else if (tipo === 'doctora') {
        userData = await DoctoraRepo.getDoctoraById(firebaseUser.uid);
      }

      authStore.set({
        user: userData,
        tipo,
        loading: false,
        error: null
      });
    } else {
      // Usuario no autenticado
      authStore.set({
        user: null,
        tipo: null,
        loading: false,
        error: null
      });
    }
  });

  return unsubscribe;
}

/**
 * Login de paciente
 */
/**
 * @param {string} correo
 * @param {string} password
 */
export async function loginPaciente(correo, password) {
  authStore.update((s) => ({ ...s, loading: true, error: null }));
  try {
    const paciente = await AuthService.loginPaciente(correo, password);
    authStore.set({
      user: paciente,
      tipo: 'paciente',
      loading: false,
      error: null
    });
    return paciente;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    authStore.update((s) => ({
      ...s,
      loading: false,
      error: msg
    }));
    throw err;
  }
}

/**
 * Registro de paciente
 */
/** @param {any} datos */
export async function registroPaciente(datos) {
  authStore.update((s) => ({ ...s, loading: true, error: null }));
  try {
    const paciente = await AuthService.registrarPaciente(datos);
    authStore.set({
      user: paciente,
      tipo: 'paciente',
      loading: false,
      error: null
    });
    return paciente;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    authStore.update((s) => ({
      ...s,
      loading: false,
      error: msg
    }));
    throw err;
  }
}

/**
 * Login de doctora
 */
/**
 * @param {string} codigo
 * @param {string} password
 */
export async function loginDoctora(codigo, password) {
  authStore.update((s) => ({ ...s, loading: true, error: null }));
  try {
    const doctora = await AuthService.loginDoctora(codigo, password);
    authStore.set({
      user: doctora,
      tipo: 'doctora',
      loading: false,
      error: null
    });
    return doctora;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    authStore.update((s) => ({
      ...s,
      loading: false,
      error: msg
    }));
    throw err;
  }
}

/**
 * Logout
 */
export async function logout() {
  try {
    await AuthService.logout();
    authStore.set({
      user: null,
      tipo: null,
      loading: false,
      error: null
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    authStore.update((s) => ({
      ...s,
      error: msg
    }));
    throw err;
  }
}

/**
 * Store derivado: usuario autenticado
 */
export const user = derived(authStore, ($authStore) => $authStore.user);

/**
 * Store derivado: tipo de usuario
 */
export const userType = derived(authStore, ($authStore) => $authStore.tipo);

/**
 * Store derivado: está cargando
 */
export const isLoading = derived(authStore, ($authStore) => $authStore.loading);

/**
 * Store derivado: está autenticado
 */
export const isAuthenticated = derived(authStore, ($authStore) => $authStore.user !== null);

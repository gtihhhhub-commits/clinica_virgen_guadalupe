// Ruta: src/lib/services/PacienteService.js
import * as PacienteRepo from '../repositories/PacienteRepository.js';

/**
 * Servicio mínimo para pacientes (placeholder)
 * Implementa wrappers simples sobre el repositorio para evitar errores de import
 */

/**
 * Obtiene pacientes asociados a una doctora (placeholder)
 * @param {string} doctoraId
 * @returns {Promise<Array<any>>} lista vacía por ahora
 */
export async function getPacientesByDoctora(doctoraId) {
  // En una implementación real, filtrar por doctoraId.
  // De momento devolvemos todos los pacientes para que la UI funcione.
  try {
    const all = await PacienteRepo.getAllPacientes();
    return all || [];
  } catch (err) {
    return [];
  }
}

/**
 * Obtiene paciente por id
 */
/** @param {string} id */
export async function getPacienteById(id) {
  return await PacienteRepo.getPacienteById(id);
}

/**
 * Actualiza paciente
 */
/** @param {string} id @param {any} data */
export async function updatePaciente(id, data) {
  return await PacienteRepo.updatePaciente(id, data);
}

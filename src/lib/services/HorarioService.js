// Ruta: src/lib/services/HorarioService.js
/**
 * Service: Horarios
 * Lógica para generar, validar y gestionar bloques horarios
 * Desacoplado de Firestore
 */

import {
  getBloqueDelDia,
  bloqueToHora,
  getBloquesDisponibles,
  esFinDeSemana,
  getProximoDiaLaboral,
  estaDentroDelDescanso
} from '../constants/horarios.js';
import { getDuracionServicio } from '../constants/servicios.js';
import * as CitaRepo from '../repositories/CitaRepository.js';

/**
 * Genera los bloques disponibles para un día específico y una duración
 * @param {Date} fecha
 * @param {string} servicioId - ID del servicio para obtener duración
 * @param {string} doctoraId - ID de la doctora
 * @returns {Promise<Array<{bloque: number, hora: string}>>}
 */
export async function generarBloquesDisponibles(fecha, servicioId, doctoraId) {
  // Validar que no sea fin de semana
  if (esFinDeSemana(fecha)) {
    return []; // Clínica cerrada sábados y domingos
  }

  // Obtener duración del servicio
  const duracionBloques = Math.ceil(getDuracionServicio(servicioId) / 20);
  if (duracionBloques === 0) {
    throw new Error('Servicio no encontrado');
  }

  // Obtener citas confirmadas del día para esta doctora
  const citasDelDia = await CitaRepo.getCitasByDoctoraAndFecha(doctoraId, fecha);

  // Extraer bloques ocupados
  /** @type {number[]} */
  const bloquesOcupados = [];
  citasDelDia.forEach((cita) => {
    if (cita.estado === 'confirmada') {
      for (let i = 0; i < cita.bloques; i++) {
        bloquesOcupados.push(cita.bloqueInicio + i);
      }
    }
  });

  // Obtener bloques disponibles
  const bloquesDisponibles = getBloquesDisponibles(duracionBloques, bloquesOcupados);

  // Convertir a formato legible
  return bloquesDisponibles.map((bloque) => ({
    bloque,
    hora: bloqueToHora(bloque),
    duracion: `${duracionBloques * 20} min`
  }));
}

/**
 * Valida si un rango de bloques es válido y no tiene conflictos
 * @param {number} bloqueInicio
 * @param {number} bloques - Cantidad de bloques
 * @param {Date} fecha
 * @param {string} doctoraId
 * @param {string} [citaIdExcluida] - Para reprogramar, excluir la cita actual
 * @returns {Promise<boolean>}
 */
export async function validarBloquesSinConflictos(bloqueInicio, bloques, fecha, doctoraId, citaIdExcluida = undefined) {
  // Validar que no incluya descanso
  for (let i = 0; i < bloques; i++) {
    if (estaDentroDelDescanso(bloqueInicio + i)) {
      return false;
    }
  }

  // Obtener citas confirmadas del día
  const citasDelDia = await CitaRepo.getCitasByDoctoraAndFecha(doctoraId, fecha);

  // Verificar conflictos
  for (const cita of citasDelDia) {
    // Excluir la cita siendo reprogramada
    if (citaIdExcluida && cita.id === citaIdExcluida) {
      continue;
    }

    if (cita.estado !== 'confirmada') {
      continue;
    }

    // Verificar si hay solapamiento
    const inicioNuevo = bloqueInicio;
    const finNuevo = bloqueInicio + bloques;

    const inicioExistente = cita.bloqueInicio;
    const finExistente = cita.bloqueInicio + cita.bloques;

    if (!(finNuevo <= inicioExistente || inicioNuevo >= finExistente)) {
      // Hay solapamiento
      return false;
    }
  }

  return true;
}

/**
 * Obtiene el próximo slot disponible desde una fecha
 * @param {Date} fechaInicio
 * @param {string} servicioId
 * @param {string} doctoraId
 * @param {number} maxDias - Máximo de días a buscar
 * @returns {Promise<{fecha: Date, bloque: number, hora: string}|null>}
 */
export async function proximoSlotDisponible(fechaInicio, servicioId, doctoraId, maxDias = 30) {
  let fechaActual = new Date(fechaInicio);

  for (let i = 0; i < maxDias; i++) {
    // Saltar fines de semana
    if (esFinDeSemana(fechaActual)) {
      fechaActual.setDate(fechaActual.getDate() + 1);
      continue;
    }

    try {
      const bloques = await generarBloquesDisponibles(fechaActual, servicioId, doctoraId);
      if (bloques.length > 0) {
        return {
          fecha: new Date(fechaActual),
          bloque: bloques[0].bloque,
          hora: bloques[0].hora
        };
      }
    } catch {
      // Continuar si hay error
    }

    fechaActual.setDate(fechaActual.getDate() + 1);
  }

  return null;
}

/**
 * Obtiene bloques para los próximos N días
 * @param {Date} fechaInicio
 * @param {string} servicioId
 * @param {string} doctoraId
 * @param {number} numDias
 * @returns {Promise<Array<{fecha: Date, bloques: Array<any>}>>}
 */
export async function bloquesPorProximos(fechaInicio, servicioId, doctoraId, numDias = 7) {
  const resultado = [];
  let fechaActual = new Date(fechaInicio);

  for (let i = 0; i < numDias; i++) {
    if (!esFinDeSemana(fechaActual)) {
      try {
        const bloques = await generarBloquesDisponibles(fechaActual, servicioId, doctoraId);
        if (bloques.length > 0) {
          resultado.push({
            fecha: new Date(fechaActual),
            bloques
          });
        }
      } catch {
        // Continuar si hay error
      }
    }

    fechaActual.setDate(fechaActual.getDate() + 1);
  }

  return resultado;
}

/**
 * Convierte un bloque a hora legible
 * @param {number} bloque
 * @returns {string}
 */
export function bloqueAHora(bloque) {
  return bloqueToHora(bloque);
}

/**
 * Calcula la duración en minutos entre dos bloques
 * @param {number} bloqueInicio
 * @param {number} cantidadBloques
 * @returns {number}
 */
export function calcularDuracionMinutos(bloqueInicio, cantidadBloques) {
  return cantidadBloques * 20;
}

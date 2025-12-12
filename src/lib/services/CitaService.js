// Ruta: src/lib/services/CitaService.js
/**
 * Service: Citas
 * Lógica completa de reservación, confirmación, cancelación y reprogramación
 * Corazón inteligente del sistema
 */

import * as CitaRepo from '../repositories/CitaRepository.js';
import * as PacienteRepo from '../repositories/PacienteRepository.js';
import * as DoctoraRepo from '../repositories/DoctoraRepository.js';
import * as HorarioService from './HorarioService.js';
import { Cita } from '../models/Cita.js';
import { getDuracionServicio, getServicioById } from '../constants/servicios.js';
import { esFinDeSemana } from '../constants/horarios.js';

/**
 * Reserva una nueva cita
 * @param {Object} datos
 * @param {string} datos.pacienteId
 * @param {string} datos.doctoraId
 * @param {string} datos.servicioId
 * @param {Date} datos.fecha
 * @param {number} datos.bloqueInicio
 * @returns {Promise<Cita>}
 */
export async function reservarCita(datos) {
  const { pacienteId, doctoraId, servicioId, fecha, bloqueInicio } = datos;

  // Validaciones básicas
  if (!pacienteId || !doctoraId || !servicioId || !fecha || bloqueInicio === undefined) {
    throw new Error('Datos incompletos para reservar cita');
  }

  // Validar que no sea fin de semana
  if (esFinDeSemana(fecha)) {
    throw new Error('No se pueden reservar citas en fin de semana');
  }

  // Validar que sea fecha futura
  const ahora = new Date();
  if (fecha < ahora) {
    throw new Error('La fecha debe ser en el futuro');
  }

  // Obtener servicio
  const servicio = getServicioById(servicioId);
  if (!servicio) {
    throw new Error('Servicio no encontrado');
  }

  // Calcular bloques necesarios
  const duracionMinutos = getDuracionServicio(servicioId);
  const bloques = Math.ceil(duracionMinutos / 20);
  
  // Nota: se omite la validación de disponibilidad para permitir reservas
  // en cualquier horario desde el cliente. La validación de conflictos
  // puede mantenerse en el servidor si se desea más adelante.

  // Crear cita
  const cita = new Cita({
    id: '', // Se generará en Firestore (cadena temporal)
    pacienteId,
    doctoraId,
    servicio: servicio.nombre,
    fecha,
    bloqueInicio,
    bloques,
    estado: Cita.ESTADOS.PENDIENTE
  });

  const citaId = await CitaRepo.createCita(cita);
  cita.id = citaId;

  return cita;
}

/**
 * Obtiene todas las citas de un paciente
 * @param {string} pacienteId
 * @returns {Promise<Cita[]>}
 */
export async function obtenerCitasPaciente(pacienteId) {
  return await CitaRepo.getCitasByPaciente(pacienteId);
}

/**
 * Obtiene todas las citas de una doctora
 * @param {string} doctoraId
 * @returns {Promise<Cita[]>}
 */
export async function obtenerCitasDoctora(doctoraId) {
  return await CitaRepo.getCitasByDoctora(doctoraId);
}

/**
 * Obtiene citas pendientes de una doctora
 * @param {string} doctoraId
 * @returns {Promise<Cita[]>}
 */
export async function obtenerCitasPendientes(doctoraId) {
  return await CitaRepo.getCitasPendientesByDoctora(doctoraId);
}

/**
 * Obtiene citas del día para una doctora
 * @param {string} doctoraId
 * @param {Date} [fecha] - Si no se proporciona, usa hoy
 * @returns {Promise<Cita[]>}
 */
export async function obtenerCitasDelDia(doctoraId, fecha = undefined) {
  const fechaBusqueda = fecha ? new Date(fecha) : new Date();
  return await CitaRepo.getCitasByDoctoraAndFecha(doctoraId, fechaBusqueda);
}

/**
 * Confirma una cita
 * @param {string} citaId
 * @returns {Promise<Cita>}
 */
export async function confirmarCita(citaId) {
  const cita = await CitaRepo.getCitaById(citaId);
  if (!cita) {
    throw new Error('Cita no encontrada');
  }

  if (cita.estado !== Cita.ESTADOS.PENDIENTE) {
    throw new Error('Solo se pueden confirmar citas pendientes');
  }

  await CitaRepo.updateCita(citaId, {
    estado: Cita.ESTADOS.CONFIRMADA,
    fechaActualizacion: new Date()
  });

  cita.estado = Cita.ESTADOS.CONFIRMADA;
  return cita;
}

/**
 * Rechaza una cita
 * @param {string} citaId
 * @param {string} motivo - Motivo del rechazo
 * @returns {Promise<Cita>}
 */
export async function rechazarCita(citaId, motivo) {
  const cita = await CitaRepo.getCitaById(citaId);
  if (!cita) {
    throw new Error('Cita no encontrada');
  }

  if (cita.estado !== Cita.ESTADOS.PENDIENTE) {
    throw new Error('Solo se pueden rechazar citas pendientes');
  }

  if (!motivo || motivo.trim().length === 0) {
    throw new Error('El motivo del rechazo es requerido');
  }

  await CitaRepo.updateCita(citaId, {
    estado: Cita.ESTADOS.RECHAZADA,
    motivoRechazo: motivo,
    fechaActualizacion: new Date()
  });

  cita.estado = Cita.ESTADOS.RECHAZADA;
  cita.motivoRechazo = motivo;
  return cita;
}

/**
 * Cancela una cita
 * @param {string} citaId
 * @param {string} [motivo]
 * @returns {Promise<Cita>}
 */
export async function cancelarCita(citaId, motivo = '') {
  const cita = await CitaRepo.getCitaById(citaId);
  if (!cita) {
    throw new Error('Cita no encontrada');
  }

  if (cita.estado === Cita.ESTADOS.COMPLETADA) {
    throw new Error('No se puede cancelar una cita completada');
  }

  await CitaRepo.updateCita(citaId, {
    estado: Cita.ESTADOS.CANCELADA,
    motivoRechazo: motivo,
    fechaActualizacion: new Date()
  });

  cita.estado = Cita.ESTADOS.CANCELADA;
  return cita;
}

/**
 * Reprograma una cita
 * @param {string} citaId
 * @param {Object} datos
 * @param {Date} datos.fecha
 * @param {number} datos.bloqueInicio
 * @returns {Promise<Cita>}
 */
export async function reprogramarCita(citaId, datos) {
  const cita = await CitaRepo.getCitaById(citaId);
  if (!cita) {
    throw new Error('Cita no encontrada');
  }

  if (cita.estado === Cita.ESTADOS.COMPLETADA || cita.estado === Cita.ESTADOS.CANCELADA) {
    throw new Error('No se puede reprogramar una cita completada o cancelada');
  }

  // Validar que no sea fin de semana
  if (esFinDeSemana(datos.fecha)) {
    throw new Error('No se pueden reservar citas en fin de semana');
  }

  // Validar disponibilidad sin conflictos (excluyendo esta cita)
  const disponible = await HorarioService.validarBloquesSinConflictos(
    datos.bloqueInicio,
    cita.bloques,
    datos.fecha,
    cita.doctoraId,
    citaId // Excluir la cita actual
  );

  if (!disponible) {
    throw new Error('El nuevo horario no está disponible');
  }

  // Actualizar cita
  await CitaRepo.updateCita(citaId, {
    fecha: datos.fecha,
    bloqueInicio: datos.bloqueInicio,
    estado: Cita.ESTADOS.PENDIENTE, // Vuelve a pendiente
    motivoRechazo: '',
    fechaActualizacion: new Date()
  });

  cita.fecha = datos.fecha;
  cita.bloqueInicio = datos.bloqueInicio;
  cita.estado = Cita.ESTADOS.PENDIENTE;
  cita.motivoRechazo = '';

  return cita;
}

/**
 * Marca una cita como completada
 * @param {string} citaId
 * @returns {Promise<Cita>}
 */
export async function marcarCompletada(citaId) {
  const cita = await CitaRepo.getCitaById(citaId);
  if (!cita) {
    throw new Error('Cita no encontrada');
  }

  if (cita.estado !== Cita.ESTADOS.CONFIRMADA) {
    throw new Error('Solo se pueden completar citas confirmadas');
  }

  await CitaRepo.updateCita(citaId, {
    estado: Cita.ESTADOS.COMPLETADA,
    fechaActualizacion: new Date()
  });

  cita.estado = Cita.ESTADOS.COMPLETADA;
  return cita;
}

/**
 * Obtiene el historial de citas de un paciente
 * @param {string} pacienteId
 * @returns {Promise<Cita[]>}
 */
export async function obtenerHistorialPaciente(pacienteId) {
  const citas = await CitaRepo.getCitasByPaciente(pacienteId);
  // Filtrar completadas
  return citas.filter((c) => c.estado === Cita.ESTADOS.COMPLETADA);
}

/**
 * Obtiene próximas citas de un paciente
 * @param {string} pacienteId
 * @returns {Promise<Cita[]>}
 */
export async function proximasCitasPaciente(pacienteId) {
  const citas = await CitaRepo.getCitasByPaciente(pacienteId);
  const ahora = new Date();

  return citas.filter((c) => {
    const esConfirmada = c.estado === Cita.ESTADOS.CONFIRMADA;
    const esEnFuturo = new Date(c.fecha) > ahora;
    return esConfirmada && esEnFuturo;
  });
}

/**
 * Obtiene citas de un paciente para una doctora específica
 * @param {string} pacienteId
 * @param {string} doctoraId
 * @returns {Promise<Cita[]>}
 */
export async function obtenerHistorialPacientePorDoctora(pacienteId, doctoraId) {
  const citas = await CitaRepo.getCitasByPaciente(pacienteId);
  return citas.filter((c) => c.doctoraId === doctoraId && c.estado === Cita.ESTADOS.COMPLETADA);
}

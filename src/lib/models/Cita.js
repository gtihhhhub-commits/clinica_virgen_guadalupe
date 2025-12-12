// Ruta: src/lib/models/Cita.js
/**
 * Model: Cita
 * Representa una cita de paciente con doctora
 */

export class Cita {
  /**
   * Estados posibles
   */
  static ESTADOS = {
    PENDIENTE: 'pendiente',
    CONFIRMADA: 'confirmada',
    RECHAZADA: 'rechazada',
    COMPLETADA: 'completada',
    CANCELADA: 'cancelada'
  };

  /**
   * @param {Object} data
   * @param {string} data.id - ID único de Firestore
   * @param {string} data.pacienteId
   * @param {string} data.doctoraId
   * @param {string} data.servicio - Nombre del servicio (Ej: "Limpieza", "Extracción")
   * @param {Date|string} data.fecha - Fecha de la cita
   * @param {number} data.bloqueInicio - Bloque horario inicial (0-27 para 9:00-19:00)
   * @param {number} data.bloques - Cantidad de bloques (duración)
   * @param {string} [data.estado] - Estado de la cita (default: 'pendiente')
   * @param {string} [data.motivoRechazo] - Si fue rechazada, motivo
   * @param {Date} [data.fechaCreacion]
   * @param {Date} [data.fechaActualizacion]
   */
  constructor({
    id,
    pacienteId,
    doctoraId,
    servicio,
    fecha,
    bloqueInicio,
    bloques,
    estado = 'pendiente',
    motivoRechazo,
    fechaCreacion,
    fechaActualizacion
  }) {
    this.id = id;
    this.pacienteId = pacienteId;
    this.doctoraId = doctoraId;
    this.servicio = servicio;
    this.fecha = fecha instanceof Date ? fecha : new Date(fecha);
    this.bloqueInicio = bloqueInicio;
    this.bloques = bloques;
    this.estado = estado;
    this.motivoRechazo = motivoRechazo || '';
    this.fechaCreacion = fechaCreacion || new Date();
    this.fechaActualizacion = fechaActualizacion || new Date();
  }

  /**
   * Getter: Hora inicio (formato HH:MM)
   */
  get horaInicio() {
    const horas = Math.floor(9 + this.bloqueInicio / 3);
    const minutos = (this.bloqueInicio % 3) * 20;
    return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}`;
  }

  /**
   * Getter: Hora fin (formato HH:MM)
   */
  get horaFin() {
    const totalBloques = this.bloqueInicio + this.bloques;
    const horas = Math.floor(9 + totalBloques / 3);
    const minutos = (totalBloques % 3) * 20;
    return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}`;
  }

  /**
   * Getter: Duración en minutos
   */
  get duracionMinutos() {
    return this.bloques * 20;
  }

  /**
   * Getter: Fecha formateada (DD/MM/YYYY)
   */
  get fechaFormato() {
    const d = new Date(this.fecha);
    const dia = String(d.getDate()).padStart(2, '0');
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const año = d.getFullYear();
    return `${dia}/${mes}/${año}`;
  }

  /**
   * Valida si la cita está confirmada
   */
  esConfirmada() {
    return this.estado === Cita.ESTADOS.CONFIRMADA;
  }

  /**
   * Valida si la cita está pendiente
   */
  esPendiente() {
    return this.estado === Cita.ESTADOS.PENDIENTE;
  }

  /**
   * Valida si la cita está completada
   */
  esCompletada() {
    return this.estado === Cita.ESTADOS.COMPLETADA;
  }

  /**
   * Convierte la instancia a objeto plano (para Firestore)
   */
  toJSON() {
    return {
      id: this.id,
      pacienteId: this.pacienteId,
      doctoraId: this.doctoraId,
      servicio: this.servicio,
      fecha: this.fecha,
      bloqueInicio: this.bloqueInicio,
      bloques: this.bloques,
      estado: this.estado,
      motivoRechazo: this.motivoRechazo,
      fechaCreacion: this.fechaCreacion,
      fechaActualizacion: this.fechaActualizacion
    };
  }
}

// Ruta: src/lib/models/Doctora.js
/**
 * Model: Doctora
 * Representa una profesional del sistema
 */

export class Doctora {
  /**
   * @param {Object} data
   * @param {string} data.id - ID único de Firestore
   * @param {string} data.nombre
   * @param {string} data.apellido
   * @param {string} data.email
   * @param {string} data.especialidad - Ej: "Ortodoncia", "Endodoncia"
   * @param {string} data.colegiado - Número de colegiado
   * @param {string} [data.bio] - Biografía profesional
   * @param {boolean} [data.activa] - Si está activa en el sistema
   */
  constructor({ id, nombre, apellido, email, especialidad, colegiado, bio, activa = true }) {
    this.id = id;
    this.nombre = nombre;
    this.apellido = apellido;
    this.email = email;
    this.especialidad = especialidad;
    this.colegiado = colegiado;
    this.bio = bio || '';
    this.activa = activa;
  }

  /**
   * Getter: Nombre completo
   */
  get nombreCompleto() {
    return `${this.nombre} ${this.apellido}`.trim();
  }

  /**
   * Getter: Identificador profesional (nombre + especialidad)
   */
  get identificador() {
    return `${this.nombreCompleto} - ${this.especialidad}`;
  }

  /**
   * Convierte la instancia a objeto plano (para Firestore)
   */
  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      apellido: this.apellido,
      email: this.email,
      especialidad: this.especialidad,
      colegiado: this.colegiado,
      bio: this.bio,
      activa: this.activa
    };
  }
}

// Ruta: src/lib/models/Paciente.js
/**
 * Model: Paciente
 * Representa una paciente del sistema
 */

export class Paciente {
  /**
   * @param {Object} data
   * @param {string} data.id - ID único de Firestore
   * @param {string} data.nombres
   * @param {string} data.apellidos
   * @param {string} data.dni - Documento de identidad
   * @param {string} data.telefono
   * @param {string} data.correo
   * @param {Date} [data.fechaNacimiento]
   * @param {string} [data.direccion]
   */
  constructor({ id, nombres, apellidos, dni, telefono, correo, fechaNacimiento, direccion}) {
    this.id = id;
    this.nombres = nombres;
    this.apellidos = apellidos;
    this.dni = dni;
    this.telefono = telefono;
    this.correo = correo;
    this.fechaNacimiento = fechaNacimiento || null;
    this.direccion = direccion || '';
  }

  /**
   * Getter: Nombre completo
   */
  get nombreCompleto() {
    return `${this.nombres} ${this.apellidos}`.trim();
  }

  /**
   * Getter: Edad aproximada
   */
  get edad() {
    if (!this.fechaNacimiento) return null;
    const hoy = new Date();
    const fecha = new Date(this.fechaNacimiento);
    let edad = hoy.getFullYear() - fecha.getFullYear();
    const mes = hoy.getMonth() - fecha.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fecha.getDate())) {
      edad--;
    }
    return edad;
  }

  /**
   * Convierte la instancia a objeto plano (para Firestore)
   */
  toJSON() {
    return {
      id: this.id,
      nombres: this.nombres,
      apellidos: this.apellidos,
      dni: this.dni,
      telefono: this.telefono,
      correo: this.correo,
      fechaNacimiento: this.fechaNacimiento,
      direccion: this.direccion,
    };
  }
}

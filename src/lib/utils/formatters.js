// Ruta: src/lib/utils/formatters.js
/**
 * Formateadores - Funciones para formatear datos para presentación
 */

/**
 * Formatea una fecha a DD/MM/YYYY
 * @param {Date|string} fecha
 * @returns {string}
 */
export function formatearFecha(fecha) {
  const d = new Date(fecha);
  const dia = String(d.getDate()).padStart(2, '0');
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const año = d.getFullYear();
  return `${dia}/${mes}/${año}`;
}

/**
 * Formatea una fecha a DD/MM/YYYY HH:MM
 * @param {Date|string} fecha
 * @returns {string}
 */
export function formatearFechaHora(fecha) {
  const d = new Date(fecha);
  const dia = String(d.getDate()).padStart(2, '0');
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const año = d.getFullYear();
  const horas = String(d.getHours()).padStart(2, '0');
  const minutos = String(d.getMinutes()).padStart(2, '0');
  return `${dia}/${mes}/${año} ${horas}:${minutos}`;
}

/**
 * Formatea una hora a HH:MM
 * @param {string} hora - Formato "HH:MM" o número en minutos
 * @returns {string}
 */
export function formatearHora(hora) {
  if (typeof hora === 'number') {
    const horas = Math.floor(hora / 60);
    const minutos = hora % 60;
    return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}`;
  }
  return hora;
}

/**
 * Formatea un nombre (primera letra mayúscula)
 * @param {string} nombre
 * @returns {string}
 */
export function formatearNombre(nombre) {
  return nombre
    .split(' ')
    .map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Formatea un estado de cita con colores/estilos
 * @param {string} estado
 * @returns {{texto: string, clase: string, color: string}}
 */
export function formatearEstadoCita(estado) {
  const estados = {
    pendiente: { texto: 'Pendiente', clase: 'estado-pendiente', color: '#FFA500' },
    confirmada: { texto: 'Confirmada', clase: 'estado-confirmada', color: '#47C0A7' },
    rechazada: { texto: 'Rechazada', clase: 'estado-rechazada', color: '#C04760' },
    completada: { texto: 'Completada', clase: 'estado-completada', color: '#065893' },
    cancelada: { texto: 'Cancelada', clase: 'estado-cancelada', color: '#999999' }
  };

  return (/** @type {Record<string, any>} */ (estados))[estado] || { texto: 'Desconocido', clase: 'estado-desconocido', color: '#000' };
}

/**
 * Formatea un teléfono
 * @param {string} telefono
 * @returns {string}
 */
export function formatearTelefono(telefono) {
  const limpio = telefono.replace(/\D/g, '');
  if (limpio.length === 9) {
    return `(${limpio.slice(0, 3)}) ${limpio.slice(3, 6)}-${limpio.slice(6)}`;
  }
  return telefono;
}

/**
 * Formatea una moneda a soles peruanos
 * @param {number} cantidad
 * @returns {string}
 */
export function formatearMoneda(cantidad) {
  return `S/. ${cantidad.toFixed(2)}`;
}

/**
 * Obtiene el nombre del día de la semana
 * @param {Date} fecha
 * @returns {string}
 */
export function getNombreDia(fecha) {
  const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  return dias[fecha.getDay()];
}

/**
 * Obtiene la descripción relativa de una fecha (ej: "Hace 2 días")
 * @param {Date|string} fecha
 * @returns {string}
 */
export function formatearFechaRelativa(fecha) {
  const d = new Date(fecha);
  const ahora = new Date();
  const diferencia = Math.floor((ahora.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));

  if (diferencia === 0) return 'Hoy';
  if (diferencia === 1) return 'Ayer';
  if (diferencia < 7) return `Hace ${diferencia} días`;
  if (diferencia < 30) return `Hace ${Math.floor(diferencia / 7)} semanas`;
  if (diferencia < 365) return `Hace ${Math.floor(diferencia / 30)} meses`;
  return `Hace ${Math.floor(diferencia / 365)} años`;
}

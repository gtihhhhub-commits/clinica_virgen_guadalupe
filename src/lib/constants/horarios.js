// Ruta: src/lib/constants/horarios.js
/**
 * Constantes: Horarios disponibles
 * Bloques de 20 minutos de 9:00 a 19:00, con descanso de 13:00 a 14:00
 */

/**
 * Horario de atención
 * Mañana: 9:00-13:00 (12 bloques de 20 min = 240 min)
 * Tarde: 14:00-19:00 (15 bloques de 20 min = 300 min)
 * Total: 27 bloques disponibles por día
 */

export const HORARIO_INICIO = 9; // 9:00 AM
export const HORARIO_FIN = 19; // 7:00 PM
export const BLOQUE_MINUTOS = 20;

export const HORARIO_MANANA_INICIO = 9;
export const HORARIO_MANANA_FIN = 13;

export const HORARIO_TARDE_INICIO = 14;
export const HORARIO_TARDE_FIN = 19;

/**
 * Días de semana (0 = domingo, 6 = sábado)
 */
export const DIAS_SEMANA = {
  LUNES: 1,
  MARTES: 2,
  MIERCOLES: 3,
  JUEVES: 4,
  VIERNES: 5,
  SABADO: 6,
  DOMINGO: 0
};

/**
 * Obtiene todos los bloques disponibles para un día
 * @returns {Array<{bloque: number, hora: string}>}
 */
export function getBloqueDelDia() {
  const bloques = [];

  // Mañana: 9:00-13:00
  for (let i = 0; i < 12; i++) {
    const horas = 9 + Math.floor(i / 3);
    const minutos = (i % 3) * 20;
    const hora = `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}`;
    bloques.push({ bloque: i, hora });
  }

  // Tarde: 14:00-19:00
  for (let i = 0; i < 15; i++) {
    const horas = 14 + Math.floor(i / 3);
    const minutos = (i % 3) * 20;
    const hora = `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}`;
    bloques.push({ bloque: 12 + i, hora });
  }

  return bloques;
}

/**
 * Convierte un número de bloque a hora legible
 * @param {number} bloque
 * @returns {string}
 */
export function bloqueToHora(bloque) {
  const horas = Math.floor(9 + bloque / 3);
  const minutos = (bloque % 3) * 20;
  return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}`;
}

/**
 * Valida si un bloque está dentro del horario de descanso
 * @param {number} bloque
 * @returns {boolean}
 */
export function estaDentroDelDescanso(bloque) {
  // Descanso de 13:00 a 14:00 (bloque 12)
  return bloque === 12;
}

/**
 * Valida si un día es fin de semana
 * @param {Date} fecha
 * @returns {boolean}
 */
export function esFinDeSemana(fecha) {
  const dia = fecha.getDay();
  return dia === DIAS_SEMANA.SABADO || dia === DIAS_SEMANA.DOMINGO;
}

/**
 * Obtiene el próximo día laboral desde una fecha
 * @param {Date} fecha
 * @returns {Date}
 */
export function getProximoDiaLaboral(fecha) {
  const resultado = new Date(fecha);
  resultado.setDate(resultado.getDate() + 1);

  while (esFinDeSemana(resultado)) {
    resultado.setDate(resultado.getDate() + 1);
  }

  return resultado;
}

/**
 * Obtiene bloques disponibles para una duración específica
 * @param {number} duracionBloques
 * @param {Array<number>} bloquesOcupados - Índices de bloques ya reservados
 * @returns {Array<number>}
 */
export function getBloquesDisponibles(duracionBloques, bloquesOcupados = []) {
  const todos = getBloqueDelDia();
  const disponibles = [];

  for (let i = 0; i < todos.length - duracionBloques + 1; i++) {
    let puedeReservar = true;

    // Verificar que ninguno de los bloques necesarios esté ocupado
    for (let j = 0; j < duracionBloques; j++) {
      if (bloquesOcupados.includes(i + j) || estaDentroDelDescanso(i + j)) {
        puedeReservar = false;
        break;
      }
    }

    if (puedeReservar) {
      disponibles.push(i);
    }
  }

  return disponibles;
}

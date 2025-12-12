// Ruta: src/lib/utils/validators.js
/**
 * Validadores - Funciones para validar datos
 */

/**
 * Valida un DNI
 * @param {string} dni
 * @returns {boolean}
 */
export function validarDNI(dni) {
  if (!dni || typeof dni !== 'string') return false;
  // Formato simple: números con posible letra al final (como en Perú)
  return /^\d{8}([A-Z])?$/.test(dni.toUpperCase());
}

/**
 * Valida un correo electrónico
 * @param {string} correo
 * @returns {boolean}
 */
export function validarEmail(correo) {
  if (!correo || typeof correo !== 'string') return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(correo);
}

/**
 * Valida un teléfono
 * @param {string} telefono
 * @returns {boolean}
 */
export function validarTelefono(telefono) {
  if (!telefono || typeof telefono !== 'string') return false;
  // Acepta formatos variados (9 dígitos mínimo)
  return /^\d{9,}$/.test(telefono.replace(/\D/g, ''));
}

/**
 * Valida una contraseña (mínimo 6 caracteres)
 * @param {string} password
 * @returns {boolean}
 */
export function validarPassword(password) {
  if (!password || typeof password !== 'string') return false;
  return password.length >= 6;
}

/**
 * Valida que no esté vacío
 * @param {string} valor
 * @returns {boolean}
 */
export function validarRequerido(valor) {
  return !!(valor && typeof valor === 'string' && valor.trim().length > 0);
}

/**
 * Valida un código de colegiado (ej: COP-12345)
 * @param {string} codigo
 * @returns {boolean}
 */
export function validarCodigoColegido(codigo) {
  if (!codigo || typeof codigo !== 'string') return false;
  // Formato flexible: letras-números
  return /^[A-Z]+-\d+$/i.test(codigo);
}

/**
 * Valida un objeto Paciente
 * @param {any} data
 * @returns {{valido: boolean, errores: string[]}}
 */
export function validarPaciente(data) {
  const errores = [];

  if (!validarRequerido(data?.nombres)) {
    errores.push('Los nombres son requeridos');
  }

  if (!validarRequerido(data?.apellidos)) {
    errores.push('Los apellidos son requeridos');
  }

  if (!validarDNI(data?.dni)) {
    errores.push('DNI inválido');
  }

  if (!validarTelefono(data?.telefono)) {
    errores.push('Teléfono inválido');
  }

  if (!validarEmail(data?.correo)) {
    errores.push('Correo electrónico inválido');
  }

  return {
    valido: errores.length === 0,
    errores
  };
}

/**
 * Valida un objeto Doctora
 * @param {any} data
 * @returns {{valido: boolean, errores: string[]}}
 */
export function validarDoctora(data) {
  const errores = [];

  if (!validarRequerido(data?.nombre)) {
    errores.push('El nombre es requerido');
  }

  if (!validarRequerido(data?.apellido)) {
    errores.push('El apellido es requerido');
  }

  if (!validarEmail(data?.email)) {
    errores.push('Correo electrónico inválido');
  }

  if (!validarRequerido(data?.especialidad)) {
    errores.push('La especialidad es requerida');
  }

  if (!validarCodigoColegido(data?.colegiado)) {
    errores.push('Código de colegiado inválido');
  }

  return {
    valido: errores.length === 0,
    errores
  };
}

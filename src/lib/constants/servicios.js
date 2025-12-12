// Ruta: src/lib/constants/servicios.js
/**
 * @typedef {Object} Servicio
 * @property {string} id
 * @property {string} nombre
 * @property {number} duracionBloques
 * @property {string} descripcion
 * @property {number} precio
 */

/**
 * Constantes: Servicios disponibles en la clínica
 * Incluye: nombre, duración (en bloques de 20 min), descripción, precio
 * @type {Servicio[]}
 */

export const SERVICIOS = [
  {
    id: 'limpieza',
    nombre: 'Limpieza y Profilaxis',
    duracionBloques: 3, // 60 minutos
    descripcion: 'Limpieza profesional de dientes',
    precio: 80
  },
  {
    id: 'consulta',
    nombre: 'Consulta General',
    duracionBloques: 2, // 40 minutos
    descripcion: 'Revisión y diagnóstico',
    precio: 50
  },
  {
    id: 'extraccion',
    nombre: 'Extracción Dental',
    duracionBloques: 4, // 80 minutos
    descripcion: 'Extracción de pieza dental',
    precio: 150
  },
  {
    id: 'endodoncia',
    nombre: 'Endodoncia (Tratamiento de Canal)',
    duracionBloques: 6, // 120 minutos
    descripcion: 'Tratamiento de conducto radicular',
    precio: 300
  },
  {
    id: 'ortodoncia-consulta',
    nombre: 'Consulta de Ortodoncia',
    duracionBloques: 3, // 60 minutos
    descripcion: 'Evaluación para tratamiento de ortodoncia',
    precio: 100
  },
  {
    id: 'blanqueamiento',
    nombre: 'Blanqueamiento Dental',
    duracionBloques: 4, // 80 minutos
    descripcion: 'Blanqueamiento estético',
    precio: 200
  }
];

/**
 * Obtiene un servicio por ID
 * @param {string} id
 * @returns {Servicio|null}
 */
export function getServicioById(id) {
  return SERVICIOS.find((s) => s.id === id) || null;
}

/**
 * Obtiene la duración en minutos de un servicio
 * @param {string} servicioId
 * @returns {number}
 */
export function getDuracionServicio(servicioId) {
  const servicio = getServicioById(servicioId);
  return servicio ? servicio.duracionBloques * 20 : 0;
}

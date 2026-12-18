import { AppDataSource, isUniqueViolation } from '../data-source.js';
import { Genero } from '../entities/Genero.js';
import { Juego } from '../entities/Juego.js';
import { HttpError, todo } from '../errors.js';
import * as plataformas from '../plataformas/plataformas.service.js';
import { borrarPortada } from './juegos.upload.js';

const repo = () => AppDataSource.getRepository(Juego);

async function save(juego) {
  try {
    return await repo().save(juego);
  } catch (e) {
    if (isUniqueViolation(e)) throw new HttpError(409, 'Ya existe un juego con ese título');
    throw e;
  }
}

// TODO fase 2: generoId -> entidad Genero, null, o HttpError 400 si no existe
async function findGenero(generoId) {
  todo('fase 2');
}

// TODO fase 5: nota media y número de jugadores de cada juego.
// Devuelve un Map: id del juego -> { notaMedia, numJugadores }
// Mientras tanto devuelve un Map vacío para que el catálogo funcione.
async function estadisticas(ids) {
  return new Map();
}

const SIN_ESTADISTICAS = { notaMedia: null, numJugadores: 0 };

// TODO fase 2: catálogo con su género, ordenado por título, y filtros
//   q        -> título que contenga el texto (LIKE)
//   generoId -> juegos de ese género
// TODO fase 3: cargar también las plataformas y filtrar por plataformaId
//   (cuidado: el filtro no debe "quitar" las otras plataformas del juego)
export async function findAll({ q, generoId, plataformaId } = {}) {
  todo('fase 2');
}

// TODO fase 2: con su género (fase 3: y sus plataformas). 404 si no existe.
export async function findOne(id) {
  todo('fase 2');
}

// Ficha completa: el juego, sus estadísticas y sus reseñas.
// TODO fase 5: rellenar las reseñas (entradas con reseña de todos los usuarios).
export async function detalle(id) {
  const juego = await findOne(id);
  const stats = (await estadisticas([id])).get(id) ?? SIN_ESTADISTICAS;
  const resenas = [];
  return Object.assign(juego, stats, { resenas });
}

// TODO fase 2: crear con su género. TODO fase 3: y sus plataformas.
export async function create({ titulo, anio = null, descripcion = null, generoId = null, plataformaIds = [] }) {
  todo('fase 2');
}

// TODO fase 2 / fase 3
export async function update(id, { generoId, plataformaIds, ...data }) {
  todo('fase 2');
}

export async function remove(id) {
  const juego = await findOne(id);
  await repo().remove(juego);
  await borrarPortada(juego.portada);
}

// TODO fase 6: guarda el nombre del fichero y borra la portada anterior
export async function setPortada(id, fichero) {
  todo('fase 6');
}

import { AppDataSource, isUniqueViolation } from '../data-source.js';
import { Plataforma } from '../entities/Plataforma.js';
import { HttpError, todo } from '../errors.js';

const repo = () => AppDataSource.getRepository(Plataforma);

async function save(plataforma) {
  try {
    return await repo().save(plataforma);
  } catch (e) {
    if (isUniqueViolation(e)) throw new HttpError(409, 'Ya existe una plataforma con ese nombre');
    throw e;
  }
}

// TODO fase 1: lista de plataformas ordenadas por nombre.
// En la fase 3, cuando exista la relación N:M, añade numJuegos con un
// QueryBuilder (mira generos.service.js: el código es el mismo).
export async function findAll() {
  todo('fase 1');
}

// TODO fase 1: 404 si no existe
export async function findOne(id, { withJuegos = false } = {}) {
  todo('fase 1');
}

// TODO fase 3: convierte [1, 4] en entidades Plataforma.
// Pista: repo().findBy({ id: In(ids) })   (import { In } from 'typeorm')
// Si falta alguna -> HttpError 400 "No existen las plataformas: ..."
export async function findByIds(ids) {
  todo('fase 3');
}

export function create({ nombre }) {
  return save(new Plataforma(nombre));
}

// TODO fase 1
export async function update(id, data) {
  todo('fase 1');
}

// TODO fase 1. ¿Qué pasa con los juegos de la plataforma? Piénsalo en la fase 3.
export async function remove(id) {
  todo('fase 1');
}

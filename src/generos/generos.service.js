import { AppDataSource, isUniqueViolation } from '../data-source.js';
import { Genero } from '../entities/Genero.js';
import { HttpError } from '../errors.js';

// Ejemplo resuelto: el CRUD de géneros es igual que el de países en la agenda.
// Úsalo como modelo para las plataformas (fase 1).

const repo = () => AppDataSource.getRepository(Genero);

async function save(genero) {
  try {
    return await repo().save(genero);
  } catch (e) {
    if (isUniqueViolation(e)) throw new HttpError(409, 'Ya existe un género con ese nombre');
    throw e;
  }
}

// TODO fase 2: cuando exista la relación Genero -> Juego, devuelve también
// numJuegos con un QueryBuilder (LEFT JOIN + COUNT + GROUP BY), como hacías
// con numProvincias en paises.service.js
export function findAll() {
  return repo().find({ order: { nombre: 'ASC' } });
}

// TODO fase 2: si withJuegos, carga también los juegos del género (relations)
export async function findOne(id, { withJuegos = false } = {}) {
  const genero = await repo().findOneBy({ id });
  if (!genero) throw new HttpError(404, `No existe el género ${id}`);
  return genero;
}

export function create({ nombre }) {
  return save(new Genero(nombre));
}

export async function update(id, data) {
  const genero = await findOne(id);
  Object.assign(genero, data);
  return save(genero);
}

// TODO fase 2: 409 si el género tiene juegos (cuéntalos con el repositorio de Juego)
export async function remove(id) {
  const genero = await findOne(id);
  await repo().remove(genero);
}

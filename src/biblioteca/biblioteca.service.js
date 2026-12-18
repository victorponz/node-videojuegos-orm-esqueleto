import { AppDataSource, isUniqueViolation } from '../data-source.js';
import { Entrada, ESTADOS } from '../entities/Entrada.js';
import { Juego } from '../entities/Juego.js';
import { HttpError, todo } from '../errors.js';

const repo = () => AppDataSource.getRepository(Entrada);

// IMPORTANTE: todas las funciones reciben el userId y deben filtrar por él.
// Un usuario nunca puede ver ni tocar la biblioteca de otro, aunque
// cambie el id de la URL (/biblioteca/7/edit).

// TODO fase 4: mis entradas (opcionalmente de un estado) con su juego y el
// género del juego, las más recientes primero
export function findAll(userId, { estado } = {}) {
  todo('fase 4');
}

// TODO fase 4: { total, horas, porEstado: { pendiente: 2, jugando: 1, ... } }
// Pista: GROUP BY e.estado con COUNT(*) y SUM(e.horas)
export async function resumen(userId) {
  todo('fase 4');
}

// TODO fase 4: mi entrada con ese id (con su juego). 404 si no existe O si es de otro
export async function findOne(userId, id) {
  todo('fase 4');
}

// ¿Tengo este juego en mi biblioteca? Devuelve la entrada o null.
// TODO fase 4. Mientras tanto devuelve null para que la ficha del juego funcione.
export async function findByJuego(userId, juegoId) {
  return null;
}

// TODO fase 4: añadir un juego. 400 si el juego no existe; 409 si ya lo tengo.
// Pista: para la relación con el usuario basta con { id: userId }
export async function add(userId, { juegoId, ...data }) {
  todo('fase 4');
}

// TODO fase 4
export async function update(userId, id, data) {
  todo('fase 4');
}

// TODO fase 4
export async function remove(userId, id) {
  todo('fase 4');
}

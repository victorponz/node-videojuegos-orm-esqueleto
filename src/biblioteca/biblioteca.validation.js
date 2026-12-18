import { ESTADOS } from '../entities/Entrada.js';
import { HttpError } from '../errors.js';
import { checkBody, defined, optionalInt, optionalString } from '../validation.js';

const CAMPOS = ['estado', 'nota', 'horas', 'resena'];

// TODO fase 4
//   create = true: al añadir un juego hace falta juegoId; estado es opcional (por defecto "pendiente")
//   partial = true: PATCH de la API, todo opcional
//   sin opciones: formulario de edición completo, estado obligatorio
// Reglas: estado en ESTADOS, nota 1-10 o vacía, horas >= 0 (vacío = 0), reseña máx. 2000
export function validateEntrada(body, { create = false, partial = false } = {}) {
  const errors = [];
  checkBody(body, create ? ['juegoId', ...CAMPOS] : CAMPOS, errors);

  const data = {};
  // ...

  if (errors.length) throw new HttpError(400, errors);
  return defined(data);
}

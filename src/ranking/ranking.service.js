import { AppDataSource } from '../data-source.js';
import { Juego } from '../entities/Juego.js';
import { todo } from '../errors.js';

// Cada función devuelve como mucho 10 filas: [{ id, titulo, portada, valor, votos? }]
// Pista: QueryBuilder sobre Juego con innerJoin('j.entradas', 'e'),
// groupBy('j.id'), un agregado (AVG, SUM, COUNT), having, orderBy y limit.

// TODO fase 5: mejor nota media, solo juegos con al menos `minVotos` notas
export async function mejorValorados({ minVotos = 2 } = {}) {
  todo('fase 5');
}

// TODO fase 5: más horas jugadas entre todos los usuarios
export async function masJugados() {
  todo('fase 5');
}

// TODO fase 5: en más bibliotecas
export async function masPopulares() {
  todo('fase 5');
}

import { EntitySchema } from 'typeorm';

export const ESTADOS = ['pendiente', 'jugando', 'completado', 'abandonado'];

export class Entrada {
  constructor(user, juego, estado = 'pendiente') {
    this.user = user;
    this.juego = juego;
    this.estado = estado;
  }
}

// Una entrada de la biblioteca: "este usuario tiene este juego".
// Es una N:M entre User y Juego CON DATOS PROPIOS, así que se modela
// como una entidad con dos relaciones many-to-one:
//
//   user 1 ──── N entrada N ──── 1 juego
//
// TODO fase 4:
//   columnas: estado (varchar 20, default 'pendiente'), nota (integer, null),
//             horas (integer, default 0), resena (text, null),
//             updatedAt (datetime, name 'updated_at', updateDate: true)
//   relaciones: user  -> many-to-one User,  columna user_id,  onDelete 'CASCADE'
//               juego -> many-to-one Juego, columna juego_id, onDelete 'CASCADE'
//   restricción: un usuario no puede tener el mismo juego dos veces
//               uniques: [{ name: 'UQ_biblioteca_user_juego', columns: ['user', 'juego'] }]
export const EntradaSchema = new EntitySchema({
  name: 'Entrada',
  target: Entrada,
  tableName: 'biblioteca',
  columns: {
    id: { type: 'integer', primary: true, generated: true },
  },
});

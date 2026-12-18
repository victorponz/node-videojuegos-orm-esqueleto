import { EntitySchema } from 'typeorm';

export class Plataforma {
  constructor(nombre) {
    this.nombre = nombre;
  }
}

// TODO fase 1: completa el mapeo. Fíjate en Genero.js: es casi igual.
//   - columnas id y nombre (varchar 50, único)
// TODO fase 3: añade la relación inversa de la N:M con Juego:
//   juegos: { type: 'many-to-many', target: 'Juego', inverseSide: 'plataformas' }
export const PlataformaSchema = new EntitySchema({
  name: 'Plataforma',
  target: Plataforma,
  tableName: 'plataforma',
  columns: {
    id: { type: 'integer', primary: true, generated: true },
    // nombre: ...
  },
});

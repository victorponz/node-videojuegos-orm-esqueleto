import { EntitySchema } from 'typeorm';

export class Juego {
  constructor(titulo) {
    this.titulo = titulo;
  }
}

// TODO fase 2: columnas y relación con Genero
//   - titulo:      varchar 150, único
//   - anio:        integer, puede ser null
//   - descripcion: text, puede ser null
//   - portada:     varchar, puede ser null (nombre del fichero subido, fase 6)
//   - genero:      many-to-one con Genero, columna genero_id, nullable,
//                  onDelete 'RESTRICT' (como Provincia.pais en la agenda)
//
// TODO fase 3: relación N:M con Plataforma (lado propietario, con joinTable):
//   tabla juego_plataforma (juego_id, plataforma_id)
//
// TODO fase 4: relación one-to-many con Entrada (inversa de Entrada.juego)
export const JuegoSchema = new EntitySchema({
  name: 'Juego',
  target: Juego,
  tableName: 'juego',
  columns: {
    id: { type: 'integer', primary: true, generated: true },
    titulo: { type: 'varchar', length: 150, unique: true },
  },
  relations: {
  },
});

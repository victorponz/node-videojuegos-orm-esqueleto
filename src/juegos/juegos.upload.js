import fs from 'node:fs/promises';
import path from 'node:path';
import { HttpError } from '../errors.js';

// Las portadas se guardan en src/public/uploads, que Express sirve como estáticos
export const UPLOADS_DIR = path.join(import.meta.dirname, '..', 'public', 'uploads');

// TODO fase 6: configura multer
//   - diskStorage en UPLOADS_DIR, con nombre juego-<id>-<timestamp>.<ext>
//     (¡nunca el nombre original del fichero!)
//   - solo image/jpeg, image/png, image/webp, image/gif
//   - máximo 2 MB
//   - un único fichero en el campo "portada": .single('portada')
//   - traduce los MulterError a HttpError 400
export function uploadPortada(req, res, next) {
  next(new HttpError(501, 'Por implementar (fase 6)'));
}

// Borra una portada del disco (si no existe, no pasa nada)
export async function borrarPortada(nombre) {
  if (!nombre) return;
  await fs.rm(path.join(UPLOADS_DIR, path.basename(nombre)), { force: true });
}

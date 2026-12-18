# GameShelf: esqueleto

Punto de partida del tutorial "Mi colección de videojuegos". La aplicación arranca
y tiene hechas la autenticación (con roles), todas las vistas, los routers y el
módulo de géneros como ejemplo resuelto. Tú completas las entidades, los servicios
y algunas validaciones siguiendo el guion.

    npm install
    npm run dev          # http://localhost:3000

1. Regístrate: el primer usuario es el **administrador**.
2. Lo que falta por hacer responde con `Error 501 · Por implementar (fase N)`.
3. Busca las tareas pendientes con:

       grep -rn "TODO" src

| Fase | Ficheros |
|---|---|
| 1. Plataformas | `entities/Plataforma.js`, `plataformas/plataformas.service.js` |
| 2. Juegos y géneros (1:N) | `entities/Juego.js`, `entities/Genero.js`, `juegos/juegos.service.js`, `generos/generos.service.js` |
| 3. Relación N:M | `entities/Juego.js`, `entities/Plataforma.js`, `juegos/juegos.validation.js`, `juegos.service.js`, `plataformas.service.js` |
| 4. Mi biblioteca | `entities/Entrada.js`, `entities/User.js`, `entities/Juego.js`, `biblioteca/biblioteca.validation.js`, `biblioteca/biblioteca.service.js` |
| 5. Estadísticas y ranking | `juegos/juegos.service.js`, `ranking/ranking.service.js` |
| 6. Portadas | `juegos/juegos.upload.js`, `juegos/juegos.service.js` |

`npm run seed` (datos de ejemplo) funciona cuando terminas la fase 4. **Borra la
base de datos** antes de crearla.

Si después de cambiar una entidad la base de datos da errores raros, borra
`videojuegos.sqlite` y vuelve a arrancar.

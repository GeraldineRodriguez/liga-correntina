# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Qué se agregó

- `POST /partidos`: carga un resultado. Responde `201` con el partido y su `id`. Responde `400` si un equipo no existe, si local y visitante son el mismo, si los goles no son enteros mayores o iguales a 0, o si el partido ya fue cargado.
- `GET /equipos/{id}/partidos`: lista los partidos del equipo (como local o visitante), ordenados por fecha. Responde `404` si el equipo no existe.

Probar: `npm run dev`, después `curl.exe http://localhost:3000/equipos/river/partidos`.

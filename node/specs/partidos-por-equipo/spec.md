# Cargar resultados y consultar partidos por equipo

**Módulo:** node
**Estado:** implementada

## Problema
La liga no puede cargar resultados de partidos ni ver los partidos de un equipo.

## Decisiones
Salen del grill-me, aceptadas con `ok`.

- `local` y `visitante` deben existir en `equipos.json`; si no, `400`.
- Local y visitante no pueden ser el mismo equipo; si lo son, `400`.
- Goles: enteros mayores o iguales a 0; si no, `400`.
- El `id` del partido lo asigna el servidor (siguiente número libre); al crear, `201` con el partido.
- Un partido repetido (misma fecha y mismos equipos) se rechaza con `400`.
- `GET /equipos/{id}/partidos`: equipo inexistente, `404`. Equipo sin partidos, `200` con lista vacía.
- El listado ordena por fecha ascendente.
- El listado incluye los partidos donde el equipo es local o visitante.
- Los datos se guardan en memoria.

Supuesto: las validaciones de goles, mismo equipo y partido repetido se implementan en la misma regla de entrada que CA-2. Solo CA-2 tiene test propio (equipo inexistente); el resto se verifica en la prueba a mano (T3).

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Cargador de resultados | cargar el resultado de un partido | que quede registrado en la liga |
| HU-2 | Hincha | ver los partidos de un equipo | saber cómo le fue a su equipo |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido válido entre dos equipos de la liga | se envía `POST /partidos` | responde `201` con el partido y un `id` nuevo |
| CA-2 | HU-1 | un partido con un equipo que no existe | se envía `POST /partidos` | responde `400` con `error` en español |
| CA-3 | HU-2 | un equipo con partidos cargados como local o visitante | se pide `GET /equipos/{id}/partidos` | responde `200` con esos partidos, ordenados por fecha |
| CA-4 | HU-2 | un id de equipo que no existe | se pide `GET /equipos/{id}/partidos` | responde `404` con `error` en español |

## Fuera de alcance
- Editar o borrar partidos.
- Tabla de posiciones.
- Persistencia en archivo o base de datos.

# Revisión: Cargar resultados y consultar partidos por equipo

Revisión estática por el agente revisor, contra `spec.md` y los estándares (`docs/estandares/general.md` y `node.md`). No se ejecutaron tests en esta revisión.

## Historias

- **HU-1 (cargar resultado):** cumple. El E2E hace POST (201) y verifica que el partido aparece en `GET /equipos/sportivo/partidos`. Depende del seed de `data/partidos.json`.
- **HU-2 (partidos del equipo):** cumple parcialmente. El E2E solo verifica el orden por fecha. No comprueba contenido, 404 ni lista vacía.

## Criterios

- **CA-1:** cumple (201, `toMatchObject`, `id` numérico).
- **CA-2:** cumple (400 con `error` string). No verifica que el mensaje esté en español.
- **CA-3:** cumple con test débil. Usa `every`, que pasa en vacío si River no tiene partidos. Mezcla pertenencia y orden en un solo test.
- **CA-4:** cumple (404 con `error` string).

## Estándares

- **Arquitectura:** `node.md` pide handlers en `<recurso>.routes.ts` sin cálculos adentro. Todo está en `src/app.ts`, con filtro, orden y cálculo de `id` dentro de los handlers. El README dice "Dónde: src/app.ts", lo que contradice al módulo; gana `node.md`.
- **Tamaños:** cumplen (`app.ts` 73 líneas; tests 49 y 51). No hay `any`. Falta una constante para el `+ 1` del `id`.
- **Tipos:** `golesLocal` y `golesVisitante` son `number | null`, pero la validación nunca acepta `null`.
- **Exports sin uso:** `fixture` y `Partido` se exportan y ningún test los usa.
- **Body sin validar del todo:** `body as Omit<Partido, 'id'>` guarda campos extra enviados por el cliente.
- **E2E:** usa `app.listen(0)` en vez de levantar `server.ts`. Aceptable.

## Casos borde sin test automático

La spec los deja a la prueba a mano (T3), y no hay evidencia escrita de esa prueba:
- Mismo equipo como local y visitante.
- Goles negativos o no enteros.
- Partido repetido.
- Equipo sin partidos (200 con lista vacía).
- Fecha no entera.
- Empate de fechas en el orden.
- Partido repetido con local y visitante invertidos: no se rechaza. La spec dice "mismos equipos", así que es ambigua.

## Alcance

- `package-lock.json` cambió solo en las marcas `peer` que reescribe `npm install`. No agrega dependencias.
- La sección "Qué se agregó" del README coincide con lo implementado.

## Riesgos

- Los E2E dependen del seed de datos.
- Hay un solo E2E por historia, así que HU-2 queda poco cubierta.

## Correcciones aplicadas

- El `POST` ya no guarda campos extra: arma el partido con los cinco campos validados.
- `Partido` acepta `null` solo para partidos sin jugar del seed; el `POST` exige goles enteros.
- Se quitaron los `export` que no usaba ningún test (`fixture`, `Partido`).
- El `+ 1` del id pasó a constante `INCREMENTO_ID`.
- CA-3 ahora exige al menos un partido de River antes de verificar pertenencia y orden.
- HU-2 (E2E) ahora exige partidos de Boca y que todos incluyan a Boca.

## Pendiente

- Casos borde sin test automático (mismo equipo, goles inválidos, partido repetido, equipo sin partidos, fecha no entera, partido repetido con local y visitante invertidos). La spec tiene máximo 4 criterios y ya están usados; agregarlos requiere cambiar la spec, o dejarlos a la prueba a mano (T3).

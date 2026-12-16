# Plan: Cargar resultados y consultar partidos por equipo

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
El README del módulo indica que los endpoints van en `src/app.ts`, así que el único archivo de código que se toca es:

- `src/app.ts`

## Enfoque
Agregar en `app.ts` dos rutas: `POST /partidos` y `GET /equipos/{id}/partidos`. Ambas usan el arreglo `fixture` en memoria. El `POST` valida el body, comprueba que los equipos existen, asigna el id y agrega el partido. El `GET` filtra los partidos donde el equipo es local o visitante, y los ordena por fecha. Las validaciones se hacen antes de tocar los datos.

## Estándares que aplican
- Handler: valida entrada, llama a la lógica, responde. Máximo 15 líneas.
- Errores: `{ "error": "mensaje en español" }`, con 400 y 404 según corresponda.
- `strict` activo, sin `any`.
- Constantes con nombre, sin números mágicos.
- Función: máximo 20 líneas y 3 parámetros.

## Riesgos y casos borde
- Los tests comparten el arreglo `fixture`: no dependen del orden ni del conteo total, solo del contenido.
- Partido repetido: se compara fecha, local y visitante.
- Un `id` de equipo con mayúsculas o espacios no existe y responde 404.

import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

const PARTIDO_VALIDO = {
  fecha: 5,
  local: 'camba-cua',
  visitante: 'mandiyu',
  golesLocal: 2,
  golesVisitante: 0,
}

describe('POST /partidos', () => {
  it('CA-1: crea un partido válido y responde 201 con id', async () => {
    const res = await request(app).post('/partidos').send(PARTIDO_VALIDO)

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject(PARTIDO_VALIDO)
    expect(typeof res.body.id).toBe('number')
  })

  it('CA-2: rechaza un equipo que no existe con 400 y error', async () => {
    const res = await request(app)
      .post('/partidos')
      .send({ ...PARTIDO_VALIDO, visitante: 'equipo-inexistente' })

    expect(res.status).toBe(400)
    expect(typeof res.body.error).toBe('string')
  })
})

describe('GET /equipos/{id}/partidos', () => {
  it('CA-3: devuelve los partidos del equipo, como local o visitante, ordenados por fecha', async () => {
    const res = await request(app).get('/equipos/river/partidos')

    expect(res.status).toBe(200)
    const partidos: { fecha: number; local: string; visitante: string }[] = res.body
    expect(partidos.length).toBeGreaterThan(0)
    expect(partidos.every((p) => p.local === 'river' || p.visitante === 'river')).toBe(true)
    const fechas = partidos.map((p) => p.fecha)
    expect([...fechas].sort((a, b) => a - b)).toEqual(fechas)
  })

  it('CA-4: responde 404 con error si el equipo no existe', async () => {
    const res = await request(app).get('/equipos/equipo-inexistente/partidos')

    expect(res.status).toBe(404)
    expect(typeof res.body.error).toBe('string')
  })
})

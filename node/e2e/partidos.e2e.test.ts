import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: partidos por equipo', () => {
  it('HU-1: cargar un resultado y verlo en los partidos del equipo', async () => {
    const partido = {
      fecha: 9,
      local: 'sportivo',
      visitante: 'alvear',
      golesLocal: 3,
      golesVisitante: 1,
    }

    const alta = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(partido),
    })
    expect(alta.status).toBe(201)

    const listado = await fetch(`${url}/equipos/sportivo/partidos`)
    expect(listado.status).toBe(200)
    const partidos: { fecha: number; golesLocal: number }[] = await listado.json()
    expect(partidos).toContainEqual(expect.objectContaining({ fecha: 9, golesLocal: 3 }))
  })

  it('HU-2: ver los partidos de un equipo ordenados por fecha', async () => {
    const res = await fetch(`${url}/equipos/boca/partidos`)

    expect(res.status).toBe(200)
    const partidos: { fecha: number; local: string; visitante: string }[] = await res.json()
    expect(partidos.length).toBeGreaterThan(0)
    expect(partidos.every((p) => p.local === "boca" || p.visitante === "boca")).toBe(true)
    const fechas = partidos.map((p) => p.fecha)
    expect([...fechas].sort((a, b) => a - b)).toEqual(fechas)
  })
})

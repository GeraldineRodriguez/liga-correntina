import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

interface Partido {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}

interface EntradaPartido {
  fecha: number
  local: string
  visitante: string
  golesLocal: number
  golesVisitante: number
}

const GOLES_MINIMOS = 0
const INCREMENTO_ID = 1

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
const fixture: Partido[] = [...partidos]

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

function existeEquipo(id: unknown): id is string {
  return typeof id === 'string' && equipos.some((e) => e.id === id)
}

function esEntero(valor: unknown): valor is number {
  return Number.isInteger(valor)
}

function esGolValido(gol: unknown): gol is number {
  return esEntero(gol) && gol >= GOLES_MINIMOS
}

function esRepetido(entrada: EntradaPartido): boolean {
  return fixture.some(
    (p) => p.fecha === entrada.fecha && p.local === entrada.local && p.visitante === entrada.visitante,
  )
}

function esPartidoValido(body: Record<string, unknown>): body is Record<string, unknown> & EntradaPartido {
  const { fecha, local, visitante, golesLocal, golesVisitante } = body
  if (!esEntero(fecha) || !existeEquipo(local) || !existeEquipo(visitante)) return false
  if (local === visitante) return false
  if (!esGolValido(golesLocal) || !esGolValido(golesVisitante)) return false
  return !esRepetido({ fecha, local, visitante, golesLocal, golesVisitante })
}

function crearPartido(entrada: EntradaPartido): Partido {
  const id = Math.max(0, ...fixture.map((p) => p.id)) + INCREMENTO_ID
  return {
    id,
    fecha: entrada.fecha,
    local: entrada.local,
    visitante: entrada.visitante,
    golesLocal: entrada.golesLocal,
    golesVisitante: entrada.golesVisitante,
  }
}

app.post('/partidos', (req, res) => {
  const body = (req.body ?? {}) as Record<string, unknown>
  if (!esPartidoValido(body)) {
    res.status(400).json({ error: 'Partido inválido: revisá equipos, goles y fecha' })
    return
  }
  const partido = crearPartido(body)
  fixture.push(partido)
  res.status(201).json(partido)
})

app.get('/equipos/:id/partidos', (req, res) => {
  const { id } = req.params
  if (!existeEquipo(id)) {
    res.status(404).json({ error: 'Equipo no encontrado' })
    return
  }
  const delEquipo = fixture
    .filter((p) => p.local === id || p.visitante === id)
    .sort((a, b) => a.fecha - b.fecha)
  res.json(delEquipo)
})

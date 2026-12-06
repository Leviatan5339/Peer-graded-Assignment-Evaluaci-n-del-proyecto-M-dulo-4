import '@angular/compiler'
import { agregarFavorito, leerAhora, limpiarLeidos, quitarFavorito } from './destinos.actions'
import { destinosReducer, estadoInicial } from './destinos.reducer'

describe('destinosReducer', () => {
  const uxmal = { id: 1, nombre: 'Uxmal', descripcion: 'Ciudad maya' }
  const celestun = { id: 2, nombre: 'Celestun', descripcion: 'Flamencos' }

  it('devuelve el estado inicial con una action desconocida', () => {
    const estado = destinosReducer(undefined, { type: 'desconocida' } as any)
    expect(estado).toEqual(estadoInicial)
  })

  it('agrega un favorito', () => {
    const estado = destinosReducer(estadoInicial, agregarFavorito({ destino: uxmal }))
    expect(estado.favoritos.length).toBe(1)
    expect(estado.favoritos[0].nombre).toBe('Uxmal')
  })

  it('no duplica un favorito que ya existe', () => {
    let estado = destinosReducer(estadoInicial, agregarFavorito({ destino: uxmal }))
    estado = destinosReducer(estado, agregarFavorito({ destino: uxmal }))
    expect(estado.favoritos.length).toBe(1)
  })

  it('quita un favorito por id', () => {
    let estado = destinosReducer(estadoInicial, agregarFavorito({ destino: uxmal }))
    estado = destinosReducer(estado, agregarFavorito({ destino: celestun }))
    estado = destinosReducer(estado, quitarFavorito({ id: 1 }))
    expect(estado.favoritos.map((d) => d.id)).toEqual([2])
  })

  it('leerAhora agrega a la lista de leidos sin repetir', () => {
    let estado = destinosReducer(estadoInicial, leerAhora({ destino: celestun }))
    estado = destinosReducer(estado, leerAhora({ destino: celestun }))
    expect(estado.leerAhora.length).toBe(1)
    expect(estado.leerAhora[0].id).toBe(2)
  })

  it('limpiarLeidos vacia la lista de leidos y conserva los favoritos', () => {
    let estado = destinosReducer(estadoInicial, agregarFavorito({ destino: uxmal }))
    estado = destinosReducer(estado, leerAhora({ destino: uxmal }))
    estado = destinosReducer(estado, limpiarLeidos())
    expect(estado.leerAhora.length).toBe(0)
    expect(estado.favoritos.length).toBe(1)
  })

  it('no modifica el estado anterior (inmutabilidad)', () => {
    const antes = destinosReducer(estadoInicial, agregarFavorito({ destino: uxmal }))
    destinosReducer(antes, agregarFavorito({ destino: celestun }))
    expect(antes.favoritos.length).toBe(1)
  })
})
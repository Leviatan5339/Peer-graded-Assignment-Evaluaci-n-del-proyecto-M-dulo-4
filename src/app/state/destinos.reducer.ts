import { createReducer, on } from '@ngrx/store'
import type { Destino } from '../destinos/destinos.service'
import { agregarFavorito, leerAhora, limpiarLeidos, quitarFavorito } from './destinos.actions'

export interface EstadoDestinos {
  favoritos: Destino[]
  leerAhora: Destino[]
}

export const estadoInicial: EstadoDestinos = { favoritos: [], leerAhora: [] }

export const destinosReducer = createReducer(
  estadoInicial,
  on(agregarFavorito, (estado, { destino }) =>
    estado.favoritos.some((d) => d.id === destino.id) ? estado : { ...estado, favoritos: [...estado.favoritos, destino] }
  ),
  on(quitarFavorito, (estado, { id }) => ({ ...estado, favoritos: estado.favoritos.filter((d) => d.id !== id) })),
  on(leerAhora, (estado, { destino }) =>
    estado.leerAhora.some((d) => d.id === destino.id) ? estado : { ...estado, leerAhora: [...estado.leerAhora, destino] }
  ),
  on(limpiarLeidos, (estado) => ({ ...estado, leerAhora: [] }))
)
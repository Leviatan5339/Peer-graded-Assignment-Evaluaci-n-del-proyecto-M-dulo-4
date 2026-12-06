import { createAction, props } from '@ngrx/store'
import type { Destino } from '../destinos/destinos.service'

export const agregarFavorito = createAction('[Explorar] Agregar favorito', props<{ destino: Destino }>())
export const quitarFavorito = createAction('[Favoritos] Quitar favorito', props<{ id: number }>())
export const leerAhora = createAction('[Favoritos] Leer ahora', props<{ destino: Destino }>())
export const limpiarLeidos = createAction('[Inicio] Limpiar leidos')
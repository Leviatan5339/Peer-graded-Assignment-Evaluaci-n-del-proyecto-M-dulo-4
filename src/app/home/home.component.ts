import { Component } from '@angular/core'
import { Application } from '@nativescript/core'
import { Store } from '@ngrx/store'
import { Observable } from 'rxjs'
import { Destino } from '../destinos/destinos.service'
import { NotificacionesService } from '../notificaciones/notificaciones.service'
import { ConfiguracionService } from '../servicios/configuracion.service'
import { limpiarLeidos } from '../state/destinos.actions'
import { selectLeerAhora } from '../state/destinos.selectors'

@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  standalone: false,
})
export class HomeComponent {
  leidos$: Observable<Destino[]>
  usuario: string

  constructor(private store: Store, config: ConfiguracionService, notificaciones: NotificacionesService) {
    // La lista se actualiza sola cada vez que el store cambia (select de la API del Store)
    this.leidos$ = this.store.select(selectLeerAhora)
    this.usuario = config.nombreUsuario
    // Registra el dispositivo en Firebase y empieza a escuchar notificaciones
    notificaciones.iniciar()
  }

  limpiar(): void {
    this.store.dispatch(limpiarLeidos())
  }

  onDrawerButtonTap(): void {
    const sideDrawer: any = Application.getRootView()
    if (sideDrawer && sideDrawer.showDrawer) {
      sideDrawer.showDrawer()
    }
  }
}
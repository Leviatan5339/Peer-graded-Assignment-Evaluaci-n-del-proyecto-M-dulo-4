import { Component, OnInit } from '@angular/core'
import { Application } from '@nativescript/core'
import { NotificacionesService } from './notificaciones.service'

@Component({
  selector: 'Notificaciones',
  templateUrl: './notificaciones.component.html',
  standalone: false,
})
export class NotificacionesComponent implements OnInit {
  constructor(public servicio: NotificacionesService) {}

  ngOnInit(): void {
    this.servicio.iniciar()
  }

  simular(): void {
    this.servicio.recibir('Notificacion de prueba', 'Asi se ve un mensaje entrante')
  }

  onDrawerButtonTap(): void {
    const sideDrawer: any = Application.getRootView()
    if (sideDrawer && sideDrawer.showDrawer) {
      sideDrawer.showDrawer()
    }
  }
}
import { Component } from '@angular/core'
import { Application } from '@nativescript/core'

@Component({
  selector: 'Mapa',
  templateUrl: './mapa.component.html',
  standalone: false,
})
export class MapaComponent {
  latitud = 21.0714
  longitud = -89.52

  // Cuando el mapa esta listo se agrega un marker
  onReady(evento: any): void {
    const mapa = evento.map
    mapa.addMarker({
      position: { lat: this.latitud, lng: this.longitud },
      title: 'Conkal, Yucatan',
      snippet: 'Marker de Mis Destinos',
    })
  }

  onDrawerButtonTap(): void {
    const sideDrawer: any = Application.getRootView()
    if (sideDrawer && sideDrawer.showDrawer) {
      sideDrawer.showDrawer()
    }
  }
}
import { Component } from '@angular/core'
import { Application, ImageSource } from '@nativescript/core'
import { isAvailable, requestPermissions, takePicture } from '@nativescript/camera'
import { shareImage, shareText } from '@nativescript/social-share'
import { ToastService } from '../buscar/toast.service'

@Component({
  selector: 'Compartir',
  templateUrl: './compartir.component.html',
  standalone: false,
})
export class CompartirComponent {
  foto: ImageSource | null = null

  constructor(private toast: ToastService) {}

  // Compartir contenido de tipo texto
  compartirTexto(): void {
    shareText('Descubre Uxmal, Chichen Itza y Celestun con la app Mis Destinos.', 'Mis Destinos')
  }

  // Compartir contenido de tipo imagen (el logo de la app, de App_Resources)
  compartirLogo(): void {
    const logo = ImageSource.fromResourceSync('ic_destino')
    if (!logo) {
      this.toast.mostrar('No se encontro la imagen')
      return
    }
    shareImage(logo, { caption: 'Mis Destinos', subject: 'Mis Destinos', fileFormat: 'png' } as any)
  }

  // Plugin camera: tomar una fotografia
  async tomarFoto(): Promise<void> {
    if (!isAvailable()) {
      this.toast.mostrar('La camara no esta disponible en este dispositivo')
      return
    }
    try {
      await requestPermissions()
      const asset = await takePicture({ width: 600, height: 600, keepAspectRatio: true, saveToGallery: false })
      this.foto = await ImageSource.fromAsset(asset)
      this.toast.mostrar('Foto tomada')
    } catch (e) {
      this.toast.mostrar('No se pudo tomar la foto (permiso denegado o cancelado)')
    }
  }

  // La foto de la camara se comparte con social-share
  compartirFoto(): void {
    if (!this.foto) {
      this.toast.mostrar('Primero toma una foto')
      return
    }
    shareImage(this.foto, { caption: 'Mi foto desde Mis Destinos', subject: 'Mi foto', fileFormat: 'jpg' } as any)
  }

  onDrawerButtonTap(): void {
    const sideDrawer: any = Application.getRootView()
    if (sideDrawer && sideDrawer.showDrawer) {
      sideDrawer.showDrawer()
    }
  }
}
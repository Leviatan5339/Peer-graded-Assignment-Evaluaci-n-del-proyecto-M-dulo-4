import { Injectable, NgZone } from '@angular/core'
import { isIOS } from '@nativescript/core'
import { firebase } from '@nativescript/firebase-core'
import '@nativescript/firebase-messaging'
import { ToastService } from '../buscar/toast.service'

// Integracion con Firebase Cloud Messaging: obtiene el token del dispositivo y muestra
// con un Toast cada notificacion que llega con la app abierta.
@Injectable({ providedIn: 'root' })
export class NotificacionesService {
  token = 'Obteniendo token...'
  mensajes: string[] = []
  private inicio?: Promise<void>

  constructor(private toast: ToastService, private zona: NgZone) {}

  iniciar(): Promise<void> {
    if (!this.inicio) {
      this.inicio = this.configurar()
    }
    return this.inicio
  }

  private async configurar(): Promise<void> {
    try {
      const mensajeria = (firebase() as any).messaging()
      if (isIOS) {
        await mensajeria.requestPermission({ ios: { alert: true } })
        await mensajeria.registerDeviceForRemoteMessages()
      }
      this.token = await mensajeria.getToken()
      console.log('FCM token: ' + this.token)
      mensajeria.onMessage(async (mensaje: any) => {
        const titulo = (mensaje && mensaje.notification && mensaje.notification.title) || (mensaje && mensaje.data && mensaje.data.title) || 'Notificacion'
        const cuerpo = (mensaje && mensaje.notification && mensaje.notification.body) || (mensaje && mensaje.data && mensaje.data.body) || ''
        this.recibir(titulo, cuerpo)
      })
    } catch (e) {
      this.token = 'Sin token. Revisa que google-services.json este en App_Resources/Android.'
      console.log('Error de Firebase: ' + e)
    }
  }

  // Toast + registro de la notificacion entrante
  recibir(titulo: string, cuerpo: string): void {
    this.zona.run(() => {
      this.mensajes.unshift(titulo + (cuerpo ? ': ' + cuerpo : ''))
    })
    this.toast.mostrar(titulo + (cuerpo ? ': ' + cuerpo : ''), true)
  }
}
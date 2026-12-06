import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular'
import { NotificacionesComponent } from './notificaciones.component'

const routes: Routes = [{ path: '', component: NotificacionesComponent }]

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptRouterModule.forChild(routes)],
  declarations: [NotificacionesComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class NotificacionesModule {}
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular'
import { MapaComponent } from './mapa.component'

const routes: Routes = [{ path: '', component: MapaComponent }]

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptRouterModule.forChild(routes)],
  declarations: [MapaComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class MapaModule {}
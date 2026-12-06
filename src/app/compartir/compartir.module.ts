import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular'
import { CompartirComponent } from './compartir.component'

const routes: Routes = [{ path: '', component: CompartirComponent }]

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptRouterModule.forChild(routes)],
  declarations: [CompartirComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class CompartirModule {}
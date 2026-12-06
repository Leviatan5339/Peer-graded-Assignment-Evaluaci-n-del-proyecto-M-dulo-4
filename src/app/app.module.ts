import { GoogleMapsModule } from '@nativescript/google-maps/angular'
import { StoreModule } from '@ngrx/store'
import { destinosReducer } from './state/destinos.reducer'
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptModule } from '@nativescript/angular'
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    GoogleMapsModule,
    StoreModule.forRoot({ destinos: destinosReducer }),AppRoutingModule, NativeScriptModule, NativeScriptUISideDrawerModule],
  declarations: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}

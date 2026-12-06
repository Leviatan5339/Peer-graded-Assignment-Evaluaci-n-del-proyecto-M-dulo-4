import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

const routes: Routes = [
  { path: "compartir", loadChildren: () => import("./compartir/compartir.module").then((m) => m.CompartirModule) },
  { path: "mapa", loadChildren: () => import("./mapa/mapa.module").then((m) => m.MapaModule) },
  { path: "notificaciones", loadChildren: () => import("./notificaciones/notificaciones.module").then((m) => m.NotificacionesModule) },
  { path: "explorar", loadChildren: () => import("./explorar/explorar.module").then((m) => m.ExplorarModule) },
  { path: "favoritos", loadChildren: () => import("./favoritos/favoritos.module").then((m) => m.FavoritosModule) },
  { path: "usuario", loadChildren: () => import("./usuario/usuario.module").then((m) => m.UsuarioModule) },
  { path: "buscar", loadChildren: () => import("./buscar/buscar.module").then((m) => m.BuscarModule) },
  { path: "destinos", loadChildren: () => import("./destinos/destinos.module").then((m) => m.DestinosModule) },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'home',
    loadChildren: () => import('~/app/home/home.module').then((m) => m.HomeModule),
  },
  {
    path: 'browse',
    loadChildren: () => import('~/app/browse/browse.module').then((m) => m.BrowseModule),
  },
  {
    path: 'search',
    loadChildren: () => import('~/app/search/search.module').then((m) => m.SearchModule),
  },
  {
    path: 'featured',
    loadChildren: () => import('~/app/featured/featured.module').then((m) => m.FeaturedModule),
  },
  {
    path: 'settings',
    loadChildren: () => import('~/app/settings/settings.module').then((m) => m.SettingsModule),
  },
]

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule],
})
export class AppRoutingModule {}

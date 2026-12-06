# Mis Destinos - NativeScript Modulo 4

Continuacion de los modulos 1 a 3.

## Que se agrego
1. **Firebase Cloud Messaging**: `src/app/notificaciones/notificaciones.service.ts` obtiene el token del dispositivo (se muestra en la pantalla Notificaciones y en consola). Requiere tu propio `google-services.json` en `App_Resources/Android/`.
2. **Toast** para cada notificacion entrante (`NotificacionesService.recibir`).
3. **social-share, texto**: `shareText` en `src/app/compartir`.
4. **social-share, imagen**: `shareImage` con el logo de la app.
5. **Camera**: `takePicture` del plugin `@nativescript/camera`.
6. **Foto de la camara compartida** con `shareImage`.
7. **Google Maps** (`@nativescript/google-maps`) con la API key propia en `AndroidManifest.xml` (`com.google.android.geo.API_KEY`).
8. **Marker** en el mapa (`map.addMarker`) en `src/app/mapa`.
9. **Pruebas Jasmine** del reducer de Redux: `src/app/state/destinos.reducer.spec.ts`.
10. **Karma JUnit reporter**: `karma.conf.js`; al correr las pruebas se genera `test-results/junit.xml`.

## Pruebas unitarias
```
npx karma start karma.conf.js --single-run
```

## Configuracion de llaves propias
- Firebase: descargar `google-services.json` de tu proyecto en Firebase Console y copiarlo a `App_Resources/Android/`.
- Google Maps: reemplazar `TU_API_KEY_DE_GOOGLE_MAPS` en `App_Resources/Android/src/main/AndroidManifest.xml`.

## Ejecutar la app
```
npm install
ns run android
```
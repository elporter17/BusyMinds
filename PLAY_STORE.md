# Busy Minds en Google Play

Guía para compilar, firmar y publicar la app de Android, y los textos y respuestas que se usaron en Play Console.

- Package: `com.busyminds.smartkids`
- Play Console: app «Busy Minds - Smart Kids» (cuenta de desarrollador personal)
- Política de privacidad: https://busyminds.edav-tech.com/privacy-policy
- Target SDK 36 (Android 16), min SDK 24, Capacitor 8

## Qué cambia en la versión de Android

La app de Google Play se compila con `ng build --configuration android`, que usa `src/index.android.html` y `src/environments/environment.android.ts`:

- Sin AdSense, sin Monetag y sin service worker.
- Sin el botón de donar (PayPal).
- Sin el permiso de internet: voces e imágenes van dentro del paquete.

El sitio web sigue igual (anuncios y donaciones), porque se compila con la configuración `production`.

## Voz e imágenes

- **Voz:** `scripts/generate-voice.mjs` crea un MP3 por letra, palabra y número (306 clips, español latino e inglés) con OpenAI `gpt-4o-mini-tts`, voz `coral`. Los reproduce `src/app/services/voice.service.ts`.
- **Imágenes:** `scripts/generate-images.mjs` crea una ilustración y una foto realista por palabra (WebP de 384 px, unos 10 KB cada una) con `gpt-image-1-mini`. Están en `src/assets/images/{drawing,real}/{es,en}/`.

Si cambias o agregas palabras en `image-style.service.ts` o en `numbers-data.service.ts`, vuelve a correr los scripts. Solo generan lo que falta:

```bash
node --env-file=../minidramas/.env scripts/generate-voice.mjs
node --env-file=../minidramas/.env scripts/generate-images.mjs
```

El botón **Sonido** del ABC usa el sonido puro de cada letra (/m/, /s/, /b/, /ă/), sin sílabas ni el nombre de la letra. Lo genera `scripts/generate-phonics.mjs`: pide a la voz una palabra de ejemplo con el primer sonido alargado y recorta ese sonido con ffmpeg, cortando por energía y por cruces por cero. Si un recorte queda vacío, reintenta. Para regenerar una letra:

```bash
node --env-file=../minidramas/.env scripts/generate-phonics.mjs --keys en/m,es/r
```

La API entrega los MP3 a 128 kbps. En la app van a 48 kbps mono, que suena igual y pesa un tercio. Comprime los audios nuevos con el ffmpeg de minidramas (en Git Bash):

```bash
for f in src/assets/voice/*/*.mp3; do ../minidramas/node_modules/ffmpeg-static/ffmpeg.exe -v error -y -i "$f" -ac 1 -b:a 48k "$f.tmp.mp3" && mv "$f.tmp.mp3" "$f"; done
```

Mantén el AAB por debajo de unos 10 MB: la compilación de Android solo copia los íconos de Ionicons que se usan (`angular.json` › `configurations.android.assets`). Si usas un ícono nuevo, agrégalo a esa lista.

## Compilar el AAB de publicación

1. Crea la llave de subida (una sola vez). Guárdala junto con su contraseña fuera del repo y con respaldo: si se pierde, hay que pedirle a Google que la reemplace.

   ```bash
   keytool -genkeypair -v -keystore C:\Users\elpor\Documents\llaves\busyminds-upload.jks -alias busyminds -keyalg RSA -keysize 2048 -validity 10000
   ```

2. Crea `android/keystore.properties` (está en `.gitignore`):

   ```properties
   storeFile=C:/Users/elpor/Documents/llaves/busyminds-upload.jks
   storePassword=TU_CONTRASEÑA
   keyAlias=busyminds
   keyPassword=TU_CONTRASEÑA
   ```

3. Compila:

   ```bash
   npm run build:android
   cd android && gradlew bundleRelease
   ```

   El AAB queda en `android/app/build/outputs/bundle/release/app-release.aab`.

4. Por cada versión nueva, sube `versionCode` y `versionName` en `android/app/build.gradle`.

## Ficha de Play Store

Los gráficos están en `store/`: ícono de 512 px, gráfico de funciones de 1024×500 y capturas de teléfono.

### Inglés (en-US, idioma predeterminado)

**Nombre:** Busy Minds - Smart Kids

**Descripción breve:**
Learn the ABC and numbers 1–50 in English & Spanish. No ads. Works offline.

**Descripción completa:**

Busy Minds is a calm, colorful learning app for kids aged 2 to 6. Tap a letter or a number and a friendly teacher voice says it out loud, with a picture to match.

🔤 ABC
• All 26 letters with a word and a picture for each one
• 3 levels with new words (Apple, Ball, Cat…)
• Hear the letter, the word, or both

🔢 Numbers
• Count from 1 to 10, then all the way to 50
• Clear voice for every number

🌎 Bilingual
• Switch between English and Spanish in one tap
• Natural voices recorded for each language

🎨 Choose how pictures look
• Friendly storybook illustrations
• Realistic photos
• Emojis

👨‍👩‍👧 Made for little ones and their parents
• No ads, no in-app purchases and no links out of the app
• Works offline: no internet needed
• No sign-up and no data collection
• Kiosk mode: hold the back button for 3 seconds to leave a section, so small hands stay in the activity

Busy Minds is free. Animals, food and quiz activities are coming soon.

### Español (es-419)

**Nombre:** Busy Minds - Smart Kids

**Descripción breve:**
Aprende el ABC y los números del 1 al 50 en español e inglés. Sin anuncios.

**Descripción completa:**

Busy Minds es una app tranquila y colorida para que niños de 2 a 6 años aprendan jugando. Toca una letra o un número y una voz amable de maestra lo dice en voz alta, con una imagen que lo acompaña.

🔤 ABC
• Las letras del abecedario, cada una con su palabra y su imagen
• 3 niveles con palabras nuevas (Avión, Barco, Casa…)
• Escucha la letra, la palabra o las dos

🔢 Números
• Cuenta del 1 al 10 y luego hasta el 50
• Voz clara para cada número

🌎 Bilingüe
• Cambia entre español e inglés con un toque
• Voces naturales para cada idioma

🎨 Elige cómo se ven las imágenes
• Ilustraciones de cuento
• Fotos realistas
• Emojis

👨‍👩‍👧 Hecha para los pequeños y sus papás
• Sin anuncios, sin compras dentro de la app y sin enlaces fuera de la app
• Funciona sin internet
• Sin registro y sin recopilar datos
• Modo kiosco: hay que mantener presionado el botón de volver 3 segundos para salir de una sección, así los niños no se salen sin querer

Busy Minds es gratis. Pronto: animales, comida y quiz.

## Respuestas de Play Console

| Sección | Respuesta |
|---|---|
| Anuncios | No contiene anuncios |
| Audiencia objetivo | 5 años o menos y 6 a 8 años. Atrae a niños: sí |
| Seguridad de los datos | No recopila ni comparte datos de usuario |
| Clasificación de contenido | Ya completada (cuestionario IARC) |
| Categoría | Juego › Educativos. Etiquetas: Educativo, Para niños |
| Contacto | elporter17@gmail.com y sitio https://busyminds.edav-tech.com |
| Política de privacidad | https://busyminds.edav-tech.com/privacy-policy |

## Prueba cerrada (cuenta personal)

Antes de pedir acceso a producción, Google exige una prueba cerrada con **al menos 12 testers que acepten participar durante 14 días seguidos**:

1. Probar y publicar › Pruebas › Prueba cerrada: crea el canal y sube el AAB.
2. Agrega los correos de Gmail de los testers (o un Grupo de Google) y comparte el enlace de participación.
3. Cuando lleven 14 días, solicita el acceso a producción desde el Panel de control.

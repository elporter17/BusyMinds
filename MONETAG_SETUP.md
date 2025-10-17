# 🎯 Configuración de Monetag - Guía Completa

## ✅ ¿Qué es Monetag?

**Monetag** (anteriormente PropellerAds) es una red publicitaria con:
- ✅ **Aprobación instantánea** (sin revisión manual)
- ✅ **CPM alto**: $1-$5 USD por 1,000 impresiones
- ✅ **Múltiples formatos**: Push, Banner, Native, Interstitial
- ✅ **Pago mínimo**: $5 USD (muy bajo)
- ✅ **Pagos**: PayPal, Payoneer, WebMoney, Wire Transfer

---

## 📋 Tu Configuración Actual

### Service Worker (Push Notifications)
```javascript
Zone ID: 10056336
Domain: 3nbf4.com
Tipo: Service Worker (Push Notifications)
```

**Ubicación**: `src/sw.js`

---

## 🚀 Implementación Completada

### 1. ✅ Service Worker Configurado

**Archivo creado**: `src/sw.js`
```javascript
self.options = {
    "domain": "3nbf4.com",
    "zoneId": 10056336
}
self.lary = ""
importScripts('https://3nbf4.com/act/files/service-worker.min.js?r=sw')
```

### 2. ✅ Registro en index.html

**Archivo modificado**: `src/index.html`
```html
<script>
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('Monetag SW registered:', registration);
      })
      .catch(error => {
        console.log('Monetag SW registration failed:', error);
      });
  }
</script>
```

### 3. ✅ Configuración de Build

**Archivo modificado**: `angular.json`
```json
"assets": [
  "src/ads.txt",
  "src/sw.js",     // ← Agregado
  "src/manifest.webmanifest"
]
```

### 4. ✅ Servicio Creado

**Archivo creado**: `src/app/services/monetag.service.ts`
- Maneja configuración de Monetag
- Carga banners, native ads, interstitials
- Métodos para enable/disable

### 5. ✅ Componente de Banner

**Archivos creados**:
- `src/app/components/monetag-banner/monetag-banner.component.ts`
- `src/app/components/monetag-banner/monetag-banner.component.html`
- `src/app/components/monetag-banner/monetag-banner.component.scss`

---

## 📱 Tipos de Anuncios Monetag

### 1. **Push Notifications** (Ya configurado ✅)
```
Zone ID: 10056336
Tipo: Service Worker Push
Pago: $0.005 - $0.02 por suscriptor/día
```

**Funcionamiento**:
- Usuario visita tu sitio
- Aparece prompt: "Permitir notificaciones"
- Si acepta, recibirá notificaciones push
- Tú ganas por cada notificación enviada

### 2. **Banner Ads** (Disponible)
Para agregar banners, necesitas crear una nueva zona en Monetag:

```html
<!-- Ejemplo de uso -->
<app-monetag-banner 
  [zoneId]="TU_ZONE_ID_AQUI" 
  position="header"
  format="banner">
</app-monetag-banner>
```

### 3. **Native Ads** (Disponible)
Anuncios que se integran con el diseño de tu app:

```html
<app-monetag-banner 
  [zoneId]="TU_ZONE_ID_AQUI" 
  position="inContent"
  format="native">
</app-monetag-banner>
```

### 4. **Interstitial Ads** (Disponible)
Anuncios de pantalla completa entre páginas:

```typescript
// En tu component.ts
constructor(private monetagService: MonetagService) {}

showInterstitial() {
  this.monetagService.loadInterstitialAd(TU_ZONE_ID_AQUI);
}
```

---

## 💰 Estrategia de Monetización Recomendada

### **Fase 1: Push Notifications (Ya activo ✅)**
```
Revenue esperado: $20-50/mes con 10k visitantes
```

**Ventajas**:
- ✅ Ya está configurado
- ✅ No interrumpe la experiencia del usuario
- ✅ Revenue pasivo continuo

**Tip**: Coloca un mensaje amigable pidiendo permitir notificaciones:
```
"🔔 ¡Recibe notificaciones de nuevas actividades educativas!"
```

### **Fase 2: Agregar Banner Ads**
```
Revenue adicional: $10-30/mes
```

**Ubicaciones recomendadas**:
1. **Header**: Arriba de cada página
2. **Footer**: Abajo de cada página
3. **Between content**: Entre secciones

⚠️ **Importante para apps educativas**:
- No uses interstitials (molestan a los niños)
- Usa banners pequeños y discretos
- Máximo 2-3 banners por página

### **Fase 3: Native Ads (Opcional)**
```
Revenue adicional: $15-40/mes
```

Se ven como parte del contenido natural de tu app.

---

## 🔧 Cómo Obtener Más Zone IDs

### Paso 1: Ir a tu Dashboard de Monetag
```
https://publishers.monetag.com
```

### Paso 2: Crear Nueva Zona
1. Click en **"Add Zone"** o **"Agregar Zona"**
2. Selecciona el formato:
   - **Banner** (300x250, 728x90, etc.)
   - **Native** (Se integra con tu diseño)
   - **Interstitial** (Pantalla completa)
3. Ingresa tu dominio: `busymindskids.com`
4. Copia el **Zone ID**

### Paso 3: Agregar a tu App

**Para Banners**:
```html
<!-- En home.page.html, abc.page.html, etc. -->
<app-monetag-banner 
  [zoneId]="1234567"    <!-- Tu nuevo Zone ID -->
  position="footer"
  format="banner">
</app-monetag-banner>
```

---

## 📊 Ejemplo de Implementación Completa

### En `home.page.html`:

```html
<ion-header>
  <!-- Header de tu app -->
</ion-header>

<ion-content>
  <!-- Banner superior (opcional) -->
  <app-monetag-banner 
    *ngIf="showAds"
    [zoneId]="1234567" 
    position="header"
    format="banner">
  </app-monetag-banner>

  <!-- Tu contenido -->
  <div class="container">
    <div class="welcome-section">
      <h1>{{ getText('greeting') }}</h1>
      <p>{{ getText('subtitle') }}</p>
    </div>

    <div class="menu-grid">
      <!-- Tus cards de ABC, Numbers, etc. -->
    </div>
  </div>

  <!-- Native ad entre contenido -->
  <app-monetag-banner 
    *ngIf="showAds"
    [zoneId]="2345678" 
    position="inContent"
    format="native">
  </app-monetag-banner>

  <!-- Banner inferior -->
  <app-monetag-banner 
    *ngIf="showAds"
    [zoneId]="3456789" 
    position="footer"
    format="banner">
  </app-monetag-banner>
</ion-content>
```

### En `home.page.ts`:

```typescript
export class HomePage {
  showAds = true; // Puedes hacer esto configurable

  constructor(private monetagService: MonetagService) {}

  toggleAds() {
    this.showAds = !this.showAds;
  }
}
```

---

## 🧪 Testing Local

### 1. Compilar la App
```bash
ionic build
```

### 2. Verificar que sw.js se copió
```bash
# Windows PowerShell
Test-Path www/sw.js    # Debe retornar True
```

### 3. Servir la App
```bash
ionic serve
```

### 4. Verificar en Console
Abre DevTools (F12) y busca:
```
Monetag SW registered: ServiceWorkerRegistration
```

### 5. Probar Push Notifications
1. Navega a tu app en Chrome
2. Debería aparecer el prompt de notificaciones
3. Acepta las notificaciones
4. Ve a tu dashboard de Monetag para ver estadísticas

---

## 📈 Seguimiento de Revenue

### Dashboard de Monetag
```
https://publishers.monetag.com/statistics
```

**Métricas importantes**:
- **Impressions**: Cuántas veces se mostró el ad
- **Clicks**: Cuántos clicks recibiste
- **Revenue**: Cuánto ganaste
- **CPM**: Costo por 1,000 impresiones
- **CTR**: Click-through rate (% de clicks)

### Revenue Esperado (Estimación)

Con **10,000 visitantes/mes**:
```
Push Notifications:  $30-60/mes   (Zone 10056336 - ya activo)
Banner Ads:          $15-35/mes   (si agregas)
Native Ads:          $20-45/mes   (si agregas)
───────────────────────────────────────────────
TOTAL:               $65-140/mes  💰
```

Con **50,000 visitantes/mes**:
```
Push Notifications:  $150-300/mes
Banner Ads:          $80-180/mes
Native Ads:          $100-220/mes
───────────────────────────────────────────────
TOTAL:               $330-700/mes  💰💰
```

---

## ⚠️ Consideraciones Importantes

### Para Apps Educativas (Niños)

1. **✅ Push Notifications**: Perfecto
   - No interrumpe la experiencia
   - Solo adultos aceptan notificaciones

2. **⚠️ Banner Ads**: Usar con moderación
   - Máximo 2 banners por página
   - Ubicaciones discretas
   - Tamaño pequeño/mediano

3. **❌ Interstitials**: NO recomendado
   - Molesta a los niños
   - Interrumpe el aprendizaje
   - Puede frustrar a los padres

### Cumplimiento COPPA

Monetag es compatible con COPPA si:
- ✅ No rastrean información personal
- ✅ Anuncios no personalizados basados en comportamiento infantil
- ✅ Push notifications solo para adultos

**Ya cubierto en tu Privacy Policy** ✅

---

## 🚀 Deploy a Producción

### Paso 1: Build de Producción
```bash
ng build --configuration production
```

### Paso 2: Verificar Archivos
```bash
ls www/sw.js        # Debe existir
ls www/ads.txt      # Debe existir
```

### Paso 3: Deploy
Sube la carpeta `www/` a tu hosting:
- Netlify: Arrastra carpeta
- Vercel: `vercel --prod`
- Firebase: `firebase deploy`

### Paso 4: Verificar en Producción
```
https://busymindskids.com/sw.js
```
Debe retornar el contenido del service worker.

---

## 🎯 Próximos Pasos Recomendados

### Inmediato (Hoy)
1. ✅ Push notifications ya están configurados
2. ⏳ Deploy a producción
3. ⏳ Esperar 24h para ver primeras estadísticas

### Corto Plazo (Esta Semana)
1. Crear zona de Banner Ads en Monetag
2. Agregar 1-2 banners discretos
3. Monitorear revenue

### Mediano Plazo (Próximo Mes)
1. Experimentar con Native Ads
2. Optimizar ubicación de anuncios
3. Evaluar balance entre UX y revenue

---

## 📞 Soporte

### Monetag Support
- **Email**: publishers@monetag.com
- **Dashboard**: https://publishers.monetag.com
- **FAQ**: https://monetag.com/faq

### Documentación
- **Push Notifications**: https://monetag.com/formats/push-notifications
- **Banner Ads**: https://monetag.com/formats/banner-ads
- **API**: https://monetag.com/api

---

## 💡 Tips para Maximizar Revenue

1. **Timing del Push Prompt**
   - No mostrar inmediatamente
   - Esperar a que usuario explore la app
   - Ofrecer algo de valor a cambio

2. **A/B Testing de Banners**
   - Prueba diferentes ubicaciones
   - Mide impact en user engagement
   - Encuentra el balance perfecto

3. **Monitoreo Constante**
   - Revisa dashboard semanalmente
   - Identifica qué páginas generan más
   - Optimiza basado en datos

4. **Combinar con Otras Fuentes**
   ```
   Monetag Push:        $50/mes
   Amazon Associates:   $40/mes
   Buy Me a Coffee:     $30/mes
   ────────────────────────────
   TOTAL:               $120/mes 💰
   ```

---

## ✅ Checklist de Implementación

- [x] Service worker creado (`src/sw.js`)
- [x] Service worker registrado en `index.html`
- [x] Angular.json configurado
- [x] Servicio Monetag creado
- [x] Componente banner creado
- [x] Módulo actualizado
- [ ] Deploy a producción
- [ ] Verificar push notifications funcionan
- [ ] Crear zonas adicionales (banners)
- [ ] Monitorear revenue en dashboard

---

## 🎉 ¡Todo Listo!

Tu app ahora tiene:
- ✅ **Monetag Push Notifications** configurado
- ✅ **Componentes reutilizables** para banners
- ✅ **Servicio flexible** para múltiples formatos
- ✅ **Listo para deploy**

**Próximo paso**: Deploy a producción y empezar a ganar! 💰

---

**Documento creado**: Octubre 17, 2025  
**Versión**: 1.0  
**Status**: ✅ Listo para producción

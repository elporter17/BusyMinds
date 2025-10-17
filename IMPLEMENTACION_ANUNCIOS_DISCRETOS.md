# 🎨 Implementación de Anuncios Discretos

## 🎯 Objetivo
Agregar anuncios **no invasivos** que no molesten a los niños ni interrumpan el aprendizaje.

---

## 📍 Ubicaciones Recomendadas

### ✅ BUENAS Ubicaciones (No Invasivas):
1. **Footer** - Al final de cada página
2. **Between Content** - Entre secciones (con espacio)
3. **Sidebar** - Costado en tablets/desktop

### ❌ MALAS Ubicaciones (Evitar):
1. Header - Molesta la navegación
2. Overlay - Cubre contenido
3. Popup - Interrumpe

---

## 🚀 Implementación Fácil

### Opción 1: Native Ad en Footer (RECOMENDADO)

#### Paso 1: Agregar en `home.page.html`

```html
<ion-content [fullscreen]="true" class="main-content">
  
  <!-- Tu contenido normal -->
  <div class="container">
    <div class="welcome-section">
      <h1>{{ getText('greeting') }}</h1>
      <p>{{ getText('subtitle') }}</p>
    </div>

    <div class="menu-grid">
      <!-- Tus cards de ABC, Numbers, etc. -->
      <ion-card class="menu-card abc-card" (click)="navigateTo('/abc')" button>
        <!-- ... -->
      </ion-card>
      
      <!-- ... más cards ... -->
    </div>
  </div>

  <!-- ✅ AGREGAR AQUÍ: Native Ad en Footer -->
  <div class="ad-container">
    <p class="ad-label">Anuncio</p>
    <app-monetag-banner 
      [zoneId]="TU_ZONE_ID_AQUI"
      position="footer"
      format="native">
    </app-monetag-banner>
  </div>

</ion-content>
```

#### Paso 2: Agregar estilos en `home.page.scss`

```scss
// Contenedor de anuncio discreto
.ad-container {
  margin: 30px auto;
  padding: 20px;
  max-width: 600px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.ad-label {
  font-size: 10px;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 10px;
  text-align: center;
}
```

---

### Opción 2: Native Ad Between Content

Para páginas con más contenido (ABC, Numbers, Colors):

```html
<!-- En abc.page.html, numbers.page.html, etc. -->
<ion-content>
  
  <!-- Sección superior -->
  <div class="letter-grid">
    <!-- Primeras 12 letras -->
  </div>

  <!-- ✅ Anuncio discreto entre contenido -->
  <div class="ad-spacer">
    <app-monetag-banner 
      [zoneId]="TU_ZONE_ID_AQUI"
      position="inContent"
      format="native">
    </app-monetag-banner>
  </div>

  <!-- Resto del contenido -->
  <div class="letter-grid">
    <!-- Últimas letras -->
  </div>

</ion-content>
```

#### Estilos para ad-spacer:

```scss
.ad-spacer {
  margin: 40px 20px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  backdrop-filter: blur(8px);
  border: 1px dashed rgba(255, 255, 255, 0.3);
}
```

---

### Opción 3: Small Banner en Sidebar (Solo Desktop/Tablet)

```html
<ion-content>
  <div class="page-layout">
    
    <!-- Contenido principal -->
    <div class="main-content">
      <!-- Tu contenido aquí -->
    </div>

    <!-- Sidebar solo en pantallas grandes -->
    <div class="sidebar" *ngIf="!isMobile">
      <app-monetag-banner 
        [zoneId]="TU_ZONE_ID_BANNER"
        position="sidebar"
        format="banner">
      </app-monetag-banner>
    </div>

  </div>
</ion-content>
```

#### Estilos responsive:

```scss
.page-layout {
  display: flex;
  gap: 20px;
  padding: 20px;
}

.main-content {
  flex: 1;
}

.sidebar {
  width: 300px;
  display: none;
}

// Solo mostrar sidebar en tablets/desktop
@media (min-width: 768px) {
  .sidebar {
    display: block;
    position: sticky;
    top: 20px;
    height: fit-content;
  }
}
```

---

## 🎯 Estrategia Por Página

### 📱 Home Page (Página Principal)
```
Anuncios: 1 Native Ad en Footer
Revenue: $$
Invasividad: Baja ✅
```

**Código**:
```html
<ion-content>
  <!-- Contenido -->
  
  <!-- Footer Ad -->
  <div class="ad-container">
    <app-monetag-banner 
      [zoneId]="NATIVE_FOOTER_ZONE_ID"
      position="footer"
      format="native">
    </app-monetag-banner>
  </div>
</ion-content>
```

---

### 🔤 ABC / Numbers / Colors Pages
```
Anuncios: 1 Native Ad entre contenido
Revenue: $$$
Invasividad: Media-Baja ✅
```

**Código**:
```html
<ion-content>
  <!-- Primera sección de letras/números -->
  <div class="grid">
    <!-- 12 items -->
  </div>

  <!-- Ad discreto -->
  <div class="ad-break">
    <app-monetag-banner 
      [zoneId]="NATIVE_CONTENT_ZONE_ID"
      position="inContent"
      format="native">
    </app-monetag-banner>
  </div>

  <!-- Segunda sección -->
  <div class="grid">
    <!-- Resto de items -->
  </div>
</ion-content>
```

---

### ⚙️ Settings Page
```
Anuncios: Ninguno
Revenue: -
Invasividad: Ninguna ✅
```

**Razón**: Página de configuración, mejor sin ads.

---

## 📊 Configuración de Control

### Agregar en `home.page.ts`:

```typescript
export class HomePage {
  // Control de anuncios
  showAds = true;
  nativeFooterZoneId = 0; // ⏳ Completar con tu Zone ID
  
  constructor() {
    // Puedes hacer esto configurable por usuario
    this.loadAdPreference();
  }

  loadAdPreference() {
    // Permite a usuarios premium desactivar ads (futuro)
    const isPremium = localStorage.getItem('isPremium');
    this.showAds = isPremium !== 'true';
  }
}
```

### En el template:

```html
<!-- Solo mostrar si showAds es true -->
<div class="ad-container" *ngIf="showAds">
  <app-monetag-banner 
    [zoneId]="nativeFooterZoneId"
    position="footer"
    format="native">
  </app-monetag-banner>
</div>
```

---

## 🎨 Estilos Globales para Ads

### Agregar en `src/global.scss`:

```scss
// Estilos globales para anuncios discretos

.ad-container {
  margin: 30px auto;
  padding: 20px;
  max-width: 600px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.ad-label {
  font-size: 9px;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 12px;
  text-align: center;
  font-weight: 600;
  opacity: 0.6;
}

.ad-spacer {
  margin: 50px 20px;
  padding: 25px;
  background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.2) 100%);
  border-radius: 20px;
  backdrop-filter: blur(8px);
  border: 2px dashed rgba(255, 255, 255, 0.2);
}

.ad-break {
  margin: 40px 0;
  padding: 30px 20px;
  background: rgba(240, 240, 240, 0.3);
  border-radius: 16px;
  position: relative;
  
  &::before {
    content: 'Anuncio';
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 8px;
    color: #aaa;
    text-transform: uppercase;
    letter-spacing: 2px;
  }
}

// Responsive
@media (max-width: 768px) {
  .ad-container {
    margin: 20px 10px;
    padding: 15px;
  }
  
  .ad-spacer {
    margin: 30px 10px;
    padding: 20px;
  }
}
```

---

## 📱 Ejemplo Completo: Home Page

### `home.page.html` (Completo):

```html
<ion-header [translucent]="true" class="custom-header">
  <ion-toolbar color="primary">
    <ion-title class="header-title">
      🎓 {{ getText('title') }}
    </ion-title>
    <ion-buttons slot="end">
      <ion-button fill="clear" (click)="toggleLanguage()">
        <ion-icon slot="start" name="language"></ion-icon>
        {{ languageService.getLanguageLabel() }}
      </ion-button>
    </ion-buttons>
  </ion-toolbar>
</ion-header>

<ion-content [fullscreen]="true" class="main-content">
  
  <div class="container">
    <div class="welcome-section">
      <h1>{{ getText('greeting') }}</h1>
      <p>{{ getText('subtitle') }}</p>
    </div>

    <div class="menu-grid">
      <!-- ABC Section -->
      <ion-card class="menu-card abc-card" (click)="navigateTo('/abc')" button>
        <ion-card-content>
          <div class="card-icon">🔤</div>
          <h2>ABC</h2>
          <p>{{ getText('abc') }}</p>
        </ion-card-content>
      </ion-card>

      <!-- Numbers Section -->
      <ion-card class="menu-card numbers-card" (click)="navigateTo('/numbers')" button>
        <ion-card-content>
          <div class="card-icon">🔢</div>
          <h2>{{ getText('numbers') }}</h2>
          <p>{{ getText('numbersDesc') }}</p>
        </ion-card-content>
      </ion-card>

      <!-- Colors Section -->
      <ion-card class="menu-card colors-card" (click)="navigateTo('/colors')" button>
        <ion-card-content>
          <div class="card-icon">🎨</div>
          <h2>{{ getText('colors') }}</h2>
          <p>{{ getText('colorsDesc') }}</p>
        </ion-card-content>
      </ion-card>

      <!-- Settings Section -->
      <ion-card class="menu-card settings-card" (click)="navigateTo('/settings')" button>
        <ion-card-content>
          <div class="card-icon">⚙️</div>
          <h2>{{ getText('settings') }}</h2>
          <p>{{ getText('settingsDesc') }}</p>
        </ion-card-content>
      </ion-card>

      <!-- Donation Section -->
      <ion-card class="menu-card donate-card" (click)="openDonation()" button>
        <ion-card-content>
          <div class="card-icon">💝</div>
          <h2>{{ getText('donate') }}</h2>
          <p>{{ getText('donateDesc') }}</p>
        </ion-card-content>
      </ion-card>
    </div>
  </div>

  <!-- ✅ NATIVE AD EN FOOTER (Discreto) -->
  <div class="ad-container" *ngIf="showAds && nativeFooterZoneId">
    <p class="ad-label">Anuncio · Advertisement</p>
    <app-monetag-banner 
      [zoneId]="nativeFooterZoneId"
      position="footer"
      format="native">
    </app-monetag-banner>
  </div>

</ion-content>
```

### `home.page.ts` (Agregar):

```typescript
export class HomePage {
  // ... código existente ...

  // ✅ AGREGAR: Control de anuncios
  showAds = true;
  nativeFooterZoneId = 0; // ⏳ Reemplazar con tu Zone ID de Native Ads

  constructor(
    private router: Router,
    private toastController: ToastController,
    public languageService: LanguageService
  ) {
    // Cargar preferencia de anuncios
    this.loadAdPreference();
  }

  loadAdPreference() {
    // Futuro: permitir desactivar ads para usuarios premium
    const hideAds = localStorage.getItem('hideAds');
    this.showAds = hideAds !== 'true';
  }

  // ... resto del código ...
}
```

---

## 🧪 Testing

### 1. Verificar Localmente

```bash
ionic serve
```

**Buscar en consola**:
```
Monetag native ad loaded in monetag-footer-xxxxx
```

### 2. Verificar Visualmente

- ✅ Anuncio aparece en footer
- ✅ No cubre contenido principal
- ✅ Se ve como parte natural del diseño
- ✅ No interrumpe navegación

### 3. Test en Móvil

```bash
ionic capacitor run android
```

Verificar que el anuncio:
- Se adapte al tamaño de pantalla
- No cause scroll horizontal
- Cargue rápido

---

## 📊 Revenue Esperado

### Con 1 Native Ad (Footer):
```
10,000 visitas/mes: $30-60/mes
25,000 visitas/mes: $75-150/mes
50,000 visitas/mes: $150-300/mes
```

### Con 2 Native Ads (Footer + Content):
```
10,000 visitas/mes: $50-90/mes  (+50%)
25,000 visitas/mes: $125-225/mes  (+50%)
50,000 visitas/mes: $250-450/mes  (+50%)
```

---

## ⚠️ Mejores Prácticas

### ✅ HACER:
1. Etiquetar anuncios como "Anuncio"
2. Usar estilos suaves que se integren
3. Dar espacio alrededor del ad
4. Probar en diferentes dispositivos
5. Monitorear impacto en UX

### ❌ NO HACER:
1. Poner ads cerca de botones importantes
2. Usar más de 2 ads por página
3. Ocultar la etiqueta "Anuncio"
4. Hacer ads que parezcan parte del contenido interactivo
5. Poner ads en páginas de configuración

---

## 🎯 Próximos Pasos

1. **Crear zonas en Monetag** (Ver `CREAR_ZONAS_MONETAG.md`)
2. **Copiar los Zone IDs** 
3. **Reemplazar** `TU_ZONE_ID_AQUI` con tus IDs reales
4. **Compilar**: `ionic build`
5. **Deploy** a producción
6. **Monitorear** revenue en dashboard

---

## 💡 Tip Final

**Empieza con 1 anuncio** (Native Footer) y monitorea:
- Revenue generado
- Feedback de usuarios
- Impacto en engagement

Después de 1-2 semanas, evalúa si agregar más ads.

**Balance perfecto**: Revenue vs. Experiencia de Usuario 🎯

---

**Tiempo de implementación**: 10-15 minutos  
**Dificultad**: Fácil ⭐⭐  
**Invasividad**: Baja ✅

# 📝 Ejemplo de Implementación de Anuncios

## Paso a Paso: Agregar Anuncios a Home Page

### **1. Importar el módulo de anuncios**

Edita: `src/app/home/home.module.ts`

```typescript
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { HomePage } from './home.page';
import { HomePageRoutingModule } from './home-routing.module';

// ✅ IMPORTAR EL MÓDULO DE ANUNCIOS
import { AdBannerModule } from '../components/ad-banner/ad-banner.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule,
    AdBannerModule  // ✅ AGREGAR AQUÍ
  ],
  declarations: [HomePage]
})
export class HomePageModule {}
```

### **2. Agregar anuncios en el HTML**

Edita: `src/app/home/home.page.html`

**ANTES:**
```html
<ion-content [fullscreen]="true" class="main-content">
  <div class="container">
    <div class="welcome-section">
      <h1>{{ getText('greeting') }}</h1>
      <p>{{ getText('subtitle') }}</p>
    </div>

    <div class="menu-grid">
      <!-- Cards... -->
    </div>
  </div>
</ion-content>
```

**DESPUÉS:**
```html
<ion-content [fullscreen]="true" class="main-content">
  <!-- ✅ ANUNCIO EN HEADER -->
  <app-ad-banner position="header" label="Anuncio"></app-ad-banner>

  <div class="container">
    <div class="welcome-section">
      <h1>{{ getText('greeting') }}</h1>
      <p>{{ getText('subtitle') }}</p>
    </div>

    <div class="menu-grid">
      <!-- Cards... -->
    </div>

    <!-- ✅ ANUNCIO EN CONTENIDO -->
    <app-ad-banner position="inContent" label="Patrocinado"></app-ad-banner>
  </div>

  <!-- ✅ ANUNCIO EN FOOTER -->
  <app-ad-banner position="footer" label="Anuncio"></app-ad-banner>
</ion-content>
```

### **3. Vista Previa (cuando enabled: false)**

Con `enabled: false` en `ads.service.ts`, **NO verás anuncios** pero el espacio estará reservado.

### **4. Vista Real (cuando enabled: true)**

Después de configurar AdSense y cambiar a `enabled: true`, verás anuncios reales de Google.

---

## 🎨 Opciones de Personalización

### **Cambiar el label:**
```html
<!-- Español -->
<app-ad-banner position="header" label="Anuncio"></app-ad-banner>
<app-ad-banner position="inContent" label="Patrocinado"></app-ad-banner>

<!-- Inglés -->
<app-ad-banner position="header" label="Advertisement"></app-ad-banner>
<app-ad-banner position="inContent" label="Sponsored"></app-ad-banner>
```

### **Diferentes posiciones:**
```html
<!-- Banner horizontal arriba -->
<app-ad-banner position="header"></app-ad-banner>

<!-- Banner entre contenido (mejor para engagement) -->
<app-ad-banner position="inContent"></app-ad-banner>

<!-- Sidebar (solo desktop) -->
<app-ad-banner position="sidebar"></app-ad-banner>

<!-- Banner horizontal abajo -->
<app-ad-banner position="footer"></app-ad-banner>
```

### **Control dinámico (TypeScript):**

Edita: `src/app/home/home.page.ts`

```typescript
import { Component } from '@angular/core';
import { AdsService } from '../services/ads.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  
  constructor(
    public adsService: AdsService  // ✅ Inyectar servicio
  ) {}

  // Verificar si los anuncios están activos
  get showAds(): boolean {
    return this.adsService.isEnabled();
  }

  // Activar/desactivar anuncios dinámicamente
  toggleAds() {
    const currentState = this.adsService.isEnabled();
    this.adsService.setEnabled(!currentState);
  }
}
```

Luego en HTML:
```html
<!-- Mostrar solo si los anuncios están activados -->
<app-ad-banner 
  *ngIf="showAds" 
  position="header">
</app-ad-banner>

<!-- Botón para toggle (solo para testing) -->
<ion-button (click)="toggleAds()">
  {{ showAds ? 'Ocultar' : 'Mostrar' }} Anuncios
</ion-button>
```

---

## 📱 Implementación en Otras Páginas

### **ABC Page**

**Módulo** (`src/app/pages/abc/abc.module.ts`):
```typescript
import { AdBannerModule } from '../../components/ad-banner/ad-banner.module';

@NgModule({
  imports: [
    // ... otros imports
    AdBannerModule
  ],
  declarations: [AbcPage]
})
export class AbcPageModule {}
```

**HTML** (`src/app/pages/abc/abc.page.html`):
```html
<ion-content>
  <app-ad-banner position="header"></app-ad-banner>
  
  <div class="container">
    <!-- Contenido existente -->
  </div>

  <app-ad-banner position="footer"></app-ad-banner>
</ion-content>
```

### **Numbers Page**

**Módulo** (`src/app/pages/numbers/numbers.module.ts`):
```typescript
import { AdBannerModule } from '../../components/ad-banner/ad-banner.module';

@NgModule({
  imports: [
    // ... otros imports
    AdBannerModule
  ],
  declarations: [NumbersPage]
})
export class NumbersPageModule {}
```

### **Settings Page**

Ideal para anuncio en footer:
```html
<ion-content>
  <!-- Contenido de settings -->
  
  <!-- Anuncio al final -->
  <app-ad-banner position="footer"></app-ad-banner>
</ion-content>
```

---

## 💡 Estrategia de Monetización Recomendada

### **Fase 1: Sin Tráfico (<1,000 visitas/mes)**
```
❌ NO activar anuncios aún
✓ Enfocarse en crear contenido
✓ Mejorar SEO
✓ Compartir en redes sociales
```

### **Fase 2: Tráfico Bajo (1,000-10,000 visitas/mes)**
```
✓ Activar AdSense
✓ 1-2 anuncios por página
✓ Posiciones: Header + Footer
Revenue esperado: $2-$20/mes
```

### **Fase 3: Tráfico Medio (10,000-100,000 visitas/mes)**
```
✓ Optimizar posiciones
✓ 2-3 anuncios por página
✓ Posiciones: Header + InContent + Footer
✓ Experimentar con formatos
Revenue esperado: $20-$200/mes
```

### **Fase 4: Tráfico Alto (>100,000 visitas/mes)**
```
✓ Todos los formatos
✓ A/B testing
✓ Considerar patrocinadores directos
✓ Explorar AdMob para móvil
Revenue esperado: $200-$2,000/mes
```

---

## 🎯 Mejores Ubicaciones por Página

### **Home Page** (Mayor tráfico):
```
✓ Header (alta visibilidad)
✓ In-Content (después de menu-grid)
✓ Footer (antes de salir)
```

### **ABC/Numbers/Colors** (Contenido educativo):
```
✓ Header (opcional)
✓ Footer (recomendado)
✗ In-Content (evitar interrumpir aprendizaje)
```

### **Settings** (Bajo tráfico):
```
✓ Footer únicamente
```

---

## 🔍 Testing Checklist

Antes de activar en producción:

- [ ] AdSense cuenta creada
- [ ] Sitio verificado
- [ ] AdSense aprobado
- [ ] Unidades de anuncios creadas
- [ ] Slot IDs copiados
- [ ] `ads.service.ts` actualizado con IDs reales
- [ ] `enabled: true` configurado
- [ ] Módulo importado en todas las páginas necesarias
- [ ] Compilación exitosa: `ng build --prod`
- [ ] Testing en localhost (no mostrará anuncios reales)
- [ ] Deploy en servidor con dominio
- [ ] Esperar 24-48 horas
- [ ] Verificar anuncios en panel de AdSense
- [ ] NO hacer clic en tus propios anuncios

---

## 💰 Maximizar Revenue

### **Aumentar tráfico:**
1. SEO: Meta tags, keywords, sitemap
2. Redes sociales: Instagram, Facebook, TikTok
3. Blog: Artículos sobre educación infantil
4. Compartir: Padres y maestros

### **Aumentar engagement:**
1. Más contenido educativo
2. Juegos interactivos
3. Progreso del niño
4. Recompensas visuales

### **Optimizar anuncios:**
1. Posiciones estratégicas
2. A/B testing
3. Formatos diversos
4. No saturar (máx 3 por página)

---

## ⚡ Quick Start

```bash
# 1. Los archivos ya están creados
# 2. Crear cuenta AdSense
# 3. Cuando esté aprobado, editar:

# src/app/services/ads.service.ts
enabled: true,
adClient: 'ca-pub-TU-ID-REAL',
adSlots: {
  header: 'TU-SLOT-ID-1',
  footer: 'TU-SLOT-ID-2',
  sidebar: 'TU-SLOT-ID-3',
  inContent: 'TU-SLOT-ID-4'
}

# 4. Importar AdBannerModule en las páginas deseadas
# 5. Agregar <app-ad-banner> en HTML
# 6. Compilar y deployar
# 7. ¡Listo!
```

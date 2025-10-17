# 💰 Guía de Implementación de Anuncios - Busy Minds

## 📅 Creación: 17 de Octubre, 2025

---

## 🎯 Opciones de Publicidad

### **1. Google AdSense** ✅ (Implementado para Web)
- **Tipo**: Anuncios display para sitios web
- **Pago**: CPC (Costo por Clic) y CPM (Costo por Mil Impresiones)
- **Revenue estimado**: $2-$10 por cada 1000 visitas (varía según nicho)
- **Aprobación**: 1-2 semanas
- **Requisitos**: 
  - Contenido original y de calidad
  - Política de privacidad
  - Al menos 20-30 páginas de contenido
  - Tráfico mínimo (varía por región)

### **2. Google AdMob** (Para apps móviles nativas)
- **Tipo**: Anuncios para aplicaciones móviles
- **Formatos**: Banners, Intersticiales, Rewarded Videos
- **Revenue estimado**: $1-$5 por cada 1000 impresiones
- **Mejor para**: Apps Android/iOS compiladas

### **3. Anuncios Propios**
- **Tipo**: Convenios directos con marcas educativas
- **Revenue**: 100% para ti
- **Requiere**: Red de contactos y tráfico establecido

---

## 🚀 Implementación Actual (Google AdSense)

### **Archivos Creados:**

#### **1. Service: `ads.service.ts`**
```
src/app/services/ads.service.ts
```

**Características:**
- ✅ Control centralizado de anuncios
- ✅ Activación/desactivación global
- ✅ Gestión de múltiples posiciones
- ✅ Carga asíncrona del script de AdSense
- ✅ Configuración de slots personalizados

**Configuración:**
```typescript
{
  enabled: false,  // Cambia a true cuando tengas AdSense aprobado
  adClient: 'ca-pub-XXXXXXXXXXXXXXXX',  // Tu ID de AdSense
  adSlots: {
    header: '1234567890',    // ID del slot de header
    footer: '1234567891',    // ID del slot de footer
    sidebar: '1234567892',   // ID del slot de sidebar
    inContent: '1234567893'  // ID del slot de contenido
  }
}
```

#### **2. Component: `ad-banner.component.ts`**
```
src/app/components/ad-banner/ad-banner.component.ts
```

**Características:**
- ✅ Componente reutilizable
- ✅ 4 posiciones predefinidas (header, footer, sidebar, inContent)
- ✅ Responsive automático
- ✅ Dark mode support
- ✅ Lazy loading de anuncios

**Uso:**
```html
<!-- En cualquier página -->
<app-ad-banner position="header"></app-ad-banner>
<app-ad-banner position="inContent"></app-ad-banner>
<app-ad-banner position="footer"></app-ad-banner>
```

#### **3. Module: `ad-banner.module.ts`**
```
src/app/components/ad-banner/ad-banner.module.ts
```

**Características:**
- ✅ Módulo standalone para importar donde sea necesario
- ✅ Incluye IonicModule y CommonModule

---

## 📋 Pasos para Activar Google AdSense

### **Paso 1: Crear Cuenta de AdSense**

1. Ve a [Google AdSense](https://www.google.com/adsense)
2. Haz clic en "Get Started"
3. Completa el formulario:
   - URL del sitio: `https://tu-dominio.com` (necesitarás un dominio)
   - Email
   - País
4. Acepta términos y condiciones

### **Paso 2: Verificar tu Sitio**

Google te dará un código para verificar tu sitio. Tienes 2 opciones:

**Opción A: Código en `<head>`**
```html
<!-- Agregar en src/index.html -->
<head>
  ...
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
     crossorigin="anonymous"></script>
</head>
```

**Opción B: ads.txt**
Crear archivo `src/ads.txt` con:
```
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

### **Paso 3: Esperar Aprobación**

- **Tiempo**: 1-2 semanas
- **Durante la espera**: Asegúrate de tener contenido de calidad
- **Email de confirmación**: Recibirás notificación cuando esté aprobado

### **Paso 4: Crear Unidades de Anuncios**

1. En tu panel de AdSense, ve a **"Ads" → "By ad unit"**
2. Crea 4 unidades de anuncios:

**a) Header Banner**
- Nombre: "Busy Minds - Header"
- Tipo: Display ads
- Tamaño: Responsive (horizontal)

**b) Footer Banner**
- Nombre: "Busy Minds - Footer"
- Tipo: Display ads
- Tamaño: Responsive (horizontal)

**c) Sidebar**
- Nombre: "Busy Minds - Sidebar"
- Tipo: Display ads
- Tamaño: Responsive (vertical)

**d) In-Content**
- Nombre: "Busy Minds - In Content"
- Tipo: In-article ads
- Tamaño: Responsive

3. **Copia los Slot IDs** de cada unidad (ej: `1234567890`)

### **Paso 5: Configurar en la App**

Edita `src/app/services/ads.service.ts`:

```typescript
private config: AdConfig = {
  enabled: true,  // ✅ Activar
  adClient: 'ca-pub-1234567890123456',  // ✅ Tu ID real
  adSlots: {
    header: '1234567890',    // ✅ Slot ID real de header
    footer: '1234567891',    // ✅ Slot ID real de footer
    sidebar: '1234567892',   // ✅ Slot ID real de sidebar
    inContent: '1234567893'  // ✅ Slot ID real de in-content
  }
};
```

---

## 🎨 Implementación en Páginas

### **Ejemplo 1: Home Page**

Edita `src/app/home/home.page.html`:

```html
<ion-content>
  <!-- Anuncio en Header -->
  <app-ad-banner position="header" label="Anuncio"></app-ad-banner>

  <div class="container">
    <div class="welcome-section">
      <h1>{{ getText('greeting') }}</h1>
      <p>{{ getText('subtitle') }}</p>
    </div>

    <div class="menu-grid">
      <!-- Cards existentes... -->
    </div>

    <!-- Anuncio en contenido -->
    <app-ad-banner position="inContent" label="Patrocinado"></app-ad-banner>

    <!-- Más contenido... -->
  </div>

  <!-- Anuncio en Footer -->
  <app-ad-banner position="footer" label="Anuncio"></app-ad-banner>
</ion-content>
```

**Importar el módulo** en `src/app/home/home.module.ts`:

```typescript
import { AdBannerModule } from '../components/ad-banner/ad-banner.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule,
    AdBannerModule  // ✅ Agregar aquí
  ],
  declarations: [HomePage]
})
export class HomePageModule {}
```

### **Ejemplo 2: ABC Page**

Edita `src/app/pages/abc/abc.module.ts`:

```typescript
import { AdBannerModule } from '../../components/ad-banner/ad-banner.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AbcPageRoutingModule,
    AdBannerModule  // ✅ Agregar
  ],
  declarations: [AbcPage]
})
export class AbcPageModule {}
```

Edita `src/app/pages/abc/abc.page.html`:

```html
<ion-content>
  <app-ad-banner position="header"></app-ad-banner>

  <div class="container">
    <!-- Contenido existente -->
    <div class="letters-grid">
      <!-- Cards... -->
    </div>

    <!-- Anuncio entre contenido -->
    <app-ad-banner position="inContent"></app-ad-banner>

    <div class="current-selection">
      <!-- Selección actual... -->
    </div>
  </div>

  <app-ad-banner position="footer"></app-ad-banner>
</ion-content>
```

---

## 💡 Mejores Prácticas

### ✅ **DO's (Hacer)**

1. **Posicionamiento estratégico**:
   - Header: Después del toolbar
   - In-Content: Entre secciones naturales
   - Footer: Final de página

2. **Etiquetado claro**:
   - Siempre usa `label="Anuncio"` o `label="Patrocinado"`
   - Cumple con regulaciones de publicidad

3. **Responsive**:
   - Los anuncios se adaptan automáticamente
   - En móvil, sidebar se oculta automáticamente

4. **Testing**:
   - Prueba en modo desarrollo antes de activar
   - Usa Chrome DevTools para inspeccionar

5. **Optimización**:
   - No más de 3 anuncios por página
   - Espaciado adecuado (mínimo 15px)
   - No interferir con contenido principal

### ❌ **DON'Ts (No Hacer)**

1. **NO hacer clic en tus propios anuncios** → Banneable
2. **NO pedir clics** → Contra políticas de Google
3. **NO poner demasiados anuncios** → Mala experiencia de usuario
4. **NO ocultar el label "Anuncio"** → Contra regulaciones
5. **NO modificar el código de AdSense** → Puede causar suspensión

---

## 📊 Revenue Estimado

### **Factores que afectan el revenue:**

1. **Tráfico**:
   - 1,000 visitantes/mes = $2-$10/mes
   - 10,000 visitantes/mes = $20-$100/mes
   - 100,000 visitantes/mes = $200-$1,000/mes

2. **Nicho** (Apps educativas para niños):
   - CPM: $1-$5 (promedio)
   - CTR: 0.5%-2% (click-through rate)

3. **Ubicación geográfica**:
   - USA, Canada, UK = CPM más alto
   - Latinoamérica = CPM más bajo

4. **Engagement**:
   - Más tiempo en sitio = Más impresiones
   - Más páginas vistas = Más oportunidades

### **Ejemplo de Cálculo:**

```
10,000 visitantes/mes
× 3 páginas por visita
× 2 anuncios por página
= 60,000 impresiones/mes

60,000 impresiones
× $2 CPM (promedio)
÷ 1,000
= $120/mes de revenue potencial
```

---

## 🔒 Política de Privacidad

**IMPORTANTE**: Google AdSense requiere que tengas una política de privacidad.

### **Actualizar Privacy Policy:**

Edita `src/app/pages/privacy-policy/privacy-policy.page.html` y agrega:

```html
<h2>Publicidad</h2>
<p>
  Esta aplicación utiliza Google AdSense para mostrar anuncios. 
  Google puede usar cookies y tecnologías similares para:
</p>
<ul>
  <li>Personalizar los anuncios que ves</li>
  <li>Medir la efectividad de los anuncios</li>
  <li>Reportar sobre tus interacciones con anuncios</li>
</ul>
<p>
  Puedes controlar la personalización de anuncios visitando 
  <a href="https://www.google.com/settings/ads" target="_blank">
    Configuración de anuncios de Google
  </a>.
</p>
<p>
  Para más información, consulta la 
  <a href="https://policies.google.com/privacy" target="_blank">
    Política de Privacidad de Google
  </a>.
</p>
```

---

## 🧪 Testing

### **Modo de Prueba (antes de aprobar AdSense):**

1. Mantén `enabled: false` en `ads.service.ts`
2. Los anuncios NO se mostrarán
3. Diseña la UI considerando el espacio

### **Después de Aprobación:**

1. Cambia `enabled: true`
2. Agrega tus IDs reales
3. Espera 24-48 horas para ver anuncios reales
4. **No hagas clic en tus propios anuncios**

### **Herramientas de Testing:**

```typescript
// En la consola del navegador (F12):
console.log('AdSense enabled:', (window as any).adsbygoogle);
```

---

## 📱 Próximos Pasos: AdMob para Móvil

Cuando compiles la app para Android/iOS, puedes implementar **Google AdMob**:

### **Ventajas de AdMob:**
- Mayor CPM que AdSense
- Formatos específicos para móvil
- Rewarded videos (alta conversión)

### **Implementación futura:**
```bash
# Instalar plugin de Capacitor
npm install @capacitor-community/admob

# Configurar en Android/iOS
npx cap sync
```

---

## 🎯 Checklist de Implementación

### **Antes de Activar:**
- [ ] Crear cuenta de Google AdSense
- [ ] Verificar sitio web (dominio propio)
- [ ] Esperar aprobación (1-2 semanas)
- [ ] Crear 4 unidades de anuncios
- [ ] Copiar Slot IDs
- [ ] Actualizar `ads.service.ts` con IDs reales
- [ ] Agregar sección de publicidad en Privacy Policy
- [ ] Importar `AdBannerModule` en páginas necesarias

### **Después de Activar:**
- [ ] Cambiar `enabled: true` en `ads.service.ts`
- [ ] Compilar y deployar: `ng build --prod`
- [ ] Esperar 24-48 horas para anuncios reales
- [ ] Monitorear en panel de AdSense
- [ ] Optimizar posicionamiento según métricas

---

## 📞 Soporte y Recursos

### **Google AdSense:**
- [Centro de Ayuda](https://support.google.com/adsense)
- [Políticas del Programa](https://support.google.com/adsense/answer/48182)
- [Optimización de Revenue](https://support.google.com/adsense/topic/1319753)

### **Documentación:**
- [AdSense Code](https://support.google.com/adsense/answer/9274019)
- [Ad Units](https://support.google.com/adsense/answer/9183549)
- [Privacy & GDPR](https://support.google.com/adsense/answer/7670013)

---

## ⚠️ Notas Importantes

1. **Requiere dominio**: AdSense no funciona en `localhost` o IPs
2. **Tiempo de activación**: 24-48 horas después de aprobar
3. **Pago mínimo**: $100 USD para recibir pagos
4. **Políticas estrictas**: Lee y cumple las políticas de Google
5. **Apps para niños**: Considera COPPA (Children's Online Privacy Protection Act)

---

## 🚀 Estado Actual

✅ **Servicio de Anuncios**: Creado y configurado
✅ **Componente de Banner**: Listo para usar
✅ **Módulo exportable**: Disponible para importar
⏳ **AdSense Account**: Pendiente de crear
⏳ **Verificación**: Pendiente
⏳ **Aprobación**: Pendiente

**Próximo paso**: Crear cuenta de Google AdSense y comenzar proceso de aprobación.

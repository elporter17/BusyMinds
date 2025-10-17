# 🎯 GUÍA RÁPIDA: Anuncios No Invasivos

## ✅ Resumen Ultra-Rápido

### 1️⃣ Crear Zone ID en Monetag (5 min)
```
1. Ir a: https://publishers.monetag.com
2. Click "Add Zone"
3. Seleccionar: "Native Ads"
4. Copiar Zone ID (ej: 1234567)
```

### 2️⃣ Agregar código en home.page.html
```html
<!-- Al final de <ion-content>, antes de </ion-content> -->
<div class="ad-container" *ngIf="showAds">
  <p class="ad-label">Anuncio</p>
  <app-monetag-banner 
    [zoneId]="1234567"    <!-- TU ZONE ID AQUÍ -->
    position="footer"
    format="native">
  </app-monetag-banner>
</div>
```

### 3️⃣ Agregar en home.page.ts
```typescript
export class HomePage {
  showAds = true;  // ✅ Agregar esta línea
  
  // ... resto del código
}
```

### 4️⃣ Agregar estilos en global.scss
```scss
.ad-container {
  margin: 30px auto;
  padding: 20px;
  max-width: 600px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 16px;
}

.ad-label {
  font-size: 10px;
  color: #999;
  text-align: center;
  margin-bottom: 10px;
}
```

### 5️⃣ Compilar y Deploy
```bash
ionic build
# Luego deploy a tu hosting
```

---

## 📊 Ubicaciones Recomendadas

### ✅ MUY BUENO (No Invasivo):
```
└── Footer (Al final de la página)
    Revenue: $$
    Molestia: Muy Baja ✅
```

### ✅ BUENO (Poco Invasivo):
```
└── Between Content (Entre secciones)
    Revenue: $$$
    Molestia: Baja ✅
```

### ⚠️ ACEPTABLE (Desktop only):
```
└── Sidebar (Solo en tablets/desktop)
    Revenue: $$
    Molestia: Media
```

### ❌ EVITAR (Invasivos):
```
✗ Header (Molesta navegación)
✗ Interstitial (Pantalla completa)
✗ Popup (Interrumpe)
```

---

## 💰 Revenue Esperado (1 Native Ad)

| Visitantes/mes | Revenue/mes |
|----------------|-------------|
| 5,000 | $15-30 |
| 10,000 | $30-60 |
| 25,000 | $75-150 |
| 50,000 | $150-300 |

---

## 🎨 Tipos de Anuncios por Invasividad

### Nivel 1: MUY DISCRETO (Recomendado)
```
Native Ads en Footer
└── Se ve natural
└── No molesta
└── Revenue: Medio-Alto
```

### Nivel 2: DISCRETO
```
Native Ads Between Content
└── Integrado con diseño
└── Poco invasivo
└── Revenue: Alto
```

### Nivel 3: VISIBLE
```
Small Banner (300x250)
└── Más obvio
└── Algo invasivo
└── Revenue: Medio
```

### Nivel 4-5: INVASIVO (NO USAR)
```
Interstitial, Popups, Video Ads
└── Muy molestos
└── Arruinan UX
└── Revenue: Alto pero pierdes usuarios ❌
```

---

## 📱 Estrategia Por Página

```
Home Page:          1 Native Footer
ABC/Numbers/Colors: 1 Native Between Content
Settings:           0 Ads (página de config)
Animals/Food:       1 Native Footer
```

**Total**: 2-3 ads en toda la app  
**Invasividad**: Muy baja ✅

---

## ⏱️ Tiempo Total

```
Crear Zone ID:      5 min
Agregar código:     10 min
Estilos:            5 min
Compilar/Deploy:    10 min
─────────────────────────
TOTAL:              30 min ⏱️
```

---

## 🎯 Siguiente Paso

**AHORA**: 
1. Abre: https://publishers.monetag.com
2. Crea zona "Native Ads"
3. Copia el Zone ID
4. Vuelve aquí y edita `home.page.html`

**Documentación completa**:
- `CREAR_ZONAS_MONETAG.md` - Cómo crear zonas
- `IMPLEMENTACION_ANUNCIOS_DISCRETOS.md` - Código completo

---

**Dificultad**: ⭐⭐ Fácil  
**Tiempo**: ⏱️ 30 minutos  
**Invasividad**: ✅ Muy baja  
**Revenue**: 💰 Medio-Alto

# 📋 Guía: Crear Zonas de Anuncios en Monetag

## 🎯 Objetivo
Configurar anuncios **discretos y no invasivos** para tu app educativa.

---

## 🔧 Paso 1: Acceder a Dashboard

1. Ve a: **https://publishers.monetag.com**
2. Inicia sesión con tu cuenta
3. Ve a la sección **"Zones"** o **"Zonas"**

---

## 🎨 Paso 2: Crear Zona de Native Ads (RECOMENDADO)

### ¿Por qué Native Ads?
- ✅ Se ven como parte natural de tu app
- ✅ No interrumpen la experiencia
- ✅ Menos molestos para niños
- ✅ Mayor CTR (más clics = más revenue)

### Crear la Zona:

1. Click en **"Add Zone"** o **"+ New Zone"**

2. Selecciona:
   - **Tipo**: Native Ads
   - **Formato**: In-Page Push o Native Banner
   - **Dominio**: `busymindskids.com`

3. Configuración recomendada:
   ```
   Nombre: "Native Footer"
   Tipo: Native Ads
   Formato: 1x1 (responsive)
   Posición: Footer
   ```

4. Click **"Create"** o **"Crear"**

5. **Copia el Zone ID** (ejemplo: 1234567)

---

## 📱 Paso 3: Crear Zona de Banner (Opcional)

### Solo si quieres banners tradicionales:

1. Click **"Add Zone"**

2. Selecciona:
   - **Tipo**: Banner
   - **Tamaño**: 300x250 (Medium Rectangle) - El más discreto
   - **Dominio**: `busymindskids.com`

3. Configuración:
   ```
   Nombre: "Banner Sidebar"
   Tipo: Banner
   Tamaño: 300x250
   ```

4. **Copia el Zone ID** (ejemplo: 2345678)

---

## 🎯 Zonas Recomendadas para tu App

### Configuración Mínima (No Invasiva):
```
1. Native Footer - Zone ID: ______ (Completar)
2. Small Banner - Zone ID: ______ (Opcional)
```

### Configuración Moderada:
```
1. Native Footer - Zone ID: ______
2. Native Between Content - Zone ID: ______
3. Small Banner Sidebar - Zone ID: ______
```

---

## ⚠️ NO Crear Estas Zonas:

❌ **Interstitial** (Pantalla completa)
❌ **Pop-under** (Abren ventana nueva)
❌ **Direct Link** (Redireccionan)
❌ **Video Ads** (Demasiado intrusivos)

**Razón**: Son muy invasivos para una app educativa infantil.

---

## 📝 Guardar tus Zone IDs

Después de crear las zonas, anota aquí:

```
Push Notifications: 10056336 ✅ (Ya configurado)
Native Footer: _____________ ⏳ (Crear ahora)
Native Content: ____________ ⏳ (Opcional)
Small Banner: ______________ ⏳ (Opcional)
```

---

## ➡️ Siguiente Paso

Una vez que tengas los Zone IDs, continúa con:
**IMPLEMENTACION_ANUNCIOS_DISCRETOS.md**

Allí te mostraré cómo agregarlos a tu app.

---

**Tiempo estimado**: 5-10 minutos  
**Dificultad**: Fácil ⭐

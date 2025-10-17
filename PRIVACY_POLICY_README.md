# 📜 Política de Privacidad - BusyMinds

## 📋 Archivos Creados

### 1. **Página dentro de la App** (`/privacy-policy`)
- **Ubicación**: `src/app/pages/privacy-policy/`
- **Ruta**: Accesible desde `/privacy-policy` dentro de la app
- **Funcionalidad**: Página bilingüe (español/inglés) integrada en la aplicación
- **Acceso**: Desde Configuración → "Política de Privacidad"

### 2. **Archivo HTML Público** (`privacy-policy.html`)
- **Ubicación**: Raíz del proyecto
- **Propósito**: Para publicar en un servidor web y usar en Play Store/App Store
- **Características**:
  - ✅ Página HTML independiente
  - ✅ Bilingüe con botón para cambiar idioma
  - ✅ Responsive (móviles y desktop)
  - ✅ Estilo profesional y atractivo
  - ✅ Sin dependencias externas

## 🚀 Cómo Publicar la Política de Privacidad

### Opción 1: GitHub Pages (GRATIS y FÁCIL)

1. **Sube el archivo al repositorio**:
   ```bash
   git add privacy-policy.html
   git commit -m "Add privacy policy HTML"
   git push
   ```

2. **Activa GitHub Pages**:
   - Ve a tu repositorio en GitHub
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: main → / (root)
   - Save

3. **URL resultante**:
   ```
   https://elporter17.github.io/BusyMinds/privacy-policy.html
   ```

4. **Usa esta URL en Play Store/App Store**

### Opción 2: Netlify (GRATIS)

1. **Crea cuenta en Netlify**: https://netlify.com

2. **Sube el archivo**:
   - Drag & Drop el archivo `privacy-policy.html`
   - Netlify genera una URL automáticamente

3. **URL ejemplo**:
   ```
   https://busyminds-privacy.netlify.app
   ```

### Opción 3: Tu Propio Servidor

Sube el archivo `privacy-policy.html` a tu servidor web:
```
https://tudominio.com/privacy-policy.html
```

## 📱 Configuración en Play Store

1. **Inicia sesión en Google Play Console**

2. **Ve a tu app → Configuración → Política de privacidad**

3. **Ingresa la URL**:
   ```
   https://elporter17.github.io/BusyMinds/privacy-policy.html
   ```

4. **Guarda los cambios**

## 🍎 Configuración en App Store (iOS)

1. **Inicia sesión en App Store Connect**

2. **Ve a tu app → App Information → Privacy Policy URL**

3. **Ingresa la URL**:
   ```
   https://elporter17.github.io/BusyMinds/privacy-policy.html
   ```

4. **Guarda los cambios**

## 📄 Contenido de la Política

La política de privacidad incluye:

### ✅ Lo que HACEMOS:
- Almacenamiento local de preferencias
- Descarga opcional de imágenes de Pixabay
- Funcionalidad completamente offline
- Seguridad para niños

### ❌ Lo que NO HACEMOS:
- ❌ NO recopilamos información personal
- ❌ NO compartimos datos con terceros
- ❌ NO mostramos publicidad
- ❌ NO usamos rastreadores o cookies
- ❌ NO pedimos permisos innecesarios

### 🛡️ Cumplimiento Legal:
- ✅ COPPA (Children's Online Privacy Protection Act)
- ✅ GDPR (General Data Protection Regulation)
- ✅ CCPA (California Consumer Privacy Act)

## 🎨 Características del Diseño

### Página dentro de la App:
- Bilingüe (cambia con el idioma de la app)
- Estilo moderno con Ionic
- Secciones destacadas con colores
- Resumen al final
- Botón de volver

### Página HTML:
- Botón para cambiar idioma (🇪🇸/🇺🇸)
- Diseño responsive
- Gradientes atractivos
- Sin dependencias (funciona sin internet después de cargar)
- Imprimible

## 🔧 Modificar la Política

### Para la página de la app:
Edita: `src/app/pages/privacy-policy/privacy-policy.page.ts`

Busca el objeto `translations` y modifica el texto.

### Para el HTML público:
Edita: `privacy-policy.html`

Busca las secciones `content-es` y `content-en` y modifica el contenido.

## 📧 Contacto

La política menciona un email de contacto:
```
support@busyminds.app
```

**IMPORTANTE**: Crea este email o cámbialo por uno real antes de publicar.

## ✅ Checklist Antes de Publicar

- [ ] Email de contacto configurado
- [ ] Fecha de actualización correcta
- [ ] URL pública funcionando
- [ ] HTML probado en móvil y desktop
- [ ] Ambos idiomas revisados
- [ ] URL agregada en Play Store/App Store
- [ ] Acceso desde la app funciona

## 🌐 Ejemplo de URL Final

Si usas GitHub Pages:
```
https://elporter17.github.io/BusyMinds/privacy-policy.html
```

Esta URL:
- ✅ Es pública y accesible 24/7
- ✅ Es GRATIS
- ✅ Cumple requisitos de Play Store y App Store
- ✅ Se puede actualizar fácilmente

## 🎯 Próximos Pasos

1. **Publicar el HTML**:
   - Sube `privacy-policy.html` a GitHub
   - Activa GitHub Pages
   - Copia la URL

2. **Configurar en Stores**:
   - Agrega la URL en Play Store
   - Agrega la URL en App Store (si aplica)

3. **Verificar**:
   - Abre la URL en el navegador
   - Prueba en móvil
   - Cambia de idioma
   - Verifica que todo se vea bien

## 📝 Notas Adicionales

- La política está diseñada para apps educativas sin recopilación de datos
- Es completamente transparente y honesta
- Cumple con todas las regulaciones principales
- Es amigable y fácil de leer
- Incluye un resumen al final para lectura rápida

---

**Fecha de creación**: Octubre 17, 2025
**Estado**: ✅ Listo para publicar
**Versión**: 1.0.0

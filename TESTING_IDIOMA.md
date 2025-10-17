# 🧪 Guía de Pruebas - Sistema de Cambio de Idioma

## 📱 Instrucciones para Probar

### 1️⃣ **Prueba Básica de Cambio de Idioma**

1. **Inicia la app** en español (idioma por defecto)
2. Ve a **ABC** (Letras del abecedario)
3. Verifica que veas:
   - ✅ Letras A, B, C...
   - ✅ Palabras en español: "Avión", "Barco", "Casa"
   - ✅ Emojis (si no has descargado imágenes)

4. **Cambia a inglés**:
   - Regresa al Home
   - Presiona el botón de idioma (🇪🇸 → 🇺🇸)
   - Ve nuevamente a **ABC**

5. Verifica que veas:
   - ✅ Letras A, B, C...
   - ✅ Palabras en inglés: "Apple", "Ball", "Cat"
   - ✅ Emojis (si no has descargado imágenes)

### 2️⃣ **Prueba de Descarga de Imágenes en Español**

1. **Asegúrate de estar en español** (🇪🇸)
2. Ve a **Configuración**
3. Selecciona **"Fotos Reales"** como estilo de imagen
4. Presiona **"Descargar Ahora"**
5. Espera a que se descarguen las 78 imágenes (puede tardar 2-5 minutos)
6. Ve a **ABC**
7. Verifica que veas:
   - ✅ Palabras en español: "Avión", "Barco", "Casa"
   - ✅ **Fotos reales** relacionadas con esas palabras en español

### 3️⃣ **Prueba de Cambio de Idioma con Imágenes Descargadas**

1. **Con imágenes descargadas en español**
2. Regresa al Home
3. **Cambia a inglés** (🇺🇸)
4. Ve a **ABC**
5. Verifica que veas:
   - ✅ Palabras en inglés: "Apple", "Ball", "Cat"
   - ✅ **Emojis** (porque no hay imágenes descargadas en inglés)
   - ❌ **NO** deben mostrarse las fotos de español

### 4️⃣ **Prueba de Descarga de Imágenes en Inglés**

1. **Estando en inglés** (🇺🇸)
2. Ve a **Configuración**
3. Asegúrate de tener **"Fotos Reales"** seleccionado
4. Presiona **"Descargar Ahora"**
5. Espera a que se descarguen las 78 imágenes
6. Ve a **ABC**
7. Verifica que veas:
   - ✅ Palabras en inglés: "Apple", "Ball", "Cat"
   - ✅ **Fotos reales** relacionadas con esas palabras en inglés

### 5️⃣ **Prueba de Cambio Bidireccional**

**Con imágenes descargadas en ambos idiomas:**

1. **En español** (🇪🇸):
   - Ve a ABC
   - Selecciona letra "A"
   - Verifica: "Avión" + foto de avión
   - Selecciona letra "G"
   - Verifica: "Gato" + foto de gato

2. **Cambia a inglés** (🇺🇸):
   - Ve a ABC
   - Selecciona letra "A"
   - Verifica: "Apple" + foto de manzana
   - Selecciona letra "G"
   - Verifica: "Giraffe" + foto de jirafa

3. **Regresa a español** (🇪🇸):
   - Verifica que todo vuelva a español correctamente

### 6️⃣ **Prueba de Niveles con Diferentes Idiomas**

1. **En español, Nivel 1**:
   - Letra A = "Avión"
   
2. **Cambia a Nivel 2**:
   - Letra A = "Árbol"
   
3. **Cambia a Nivel 3**:
   - Letra A = "Abeja"

4. **Cambia a inglés (mantiene Nivel 3)**:
   - Letra A = "Airplane" (nivel 3 en inglés)

5. **Cambia a Nivel 1 en inglés**:
   - Letra A = "Apple"

6. **Regresa a español (mantiene Nivel 1)**:
   - Letra A = "Avión"

### 7️⃣ **Prueba de Audio con Diferentes Idiomas**

1. **En español**:
   - Ve a ABC
   - Selecciona letra "A"
   - Escucha el audio: debe decir "A" y "Avión" con acento español

2. **Cambia a inglés**:
   - Selecciona letra "A"
   - Escucha el audio: debe decir "A" y "Apple" con acento inglés

## ✅ Checklist de Verificación

### Comportamiento Esperado

- [ ] Al cambiar idioma, las palabras cambian inmediatamente
- [ ] Al cambiar idioma sin imágenes descargadas, se muestran emojis
- [ ] Al cambiar idioma con imágenes solo en un idioma:
  - [ ] En idioma con imágenes: muestra fotos reales
  - [ ] En idioma sin imágenes: muestra emojis
- [ ] Al cambiar idioma con imágenes en ambos idiomas:
  - [ ] Cada idioma muestra sus propias fotos
  - [ ] Las fotos corresponden a las palabras del idioma actual
- [ ] El audio se reproduce en el idioma correcto
- [ ] Los niveles se mantienen al cambiar de idioma
- [ ] El cambio de nivel actualiza las palabras e imágenes correctamente

### Comportamiento NO Deseado (Errores a Reportar)

- [ ] ❌ Las palabras no cambian al cambiar idioma
- [ ] ❌ Se muestran fotos del idioma anterior
- [ ] ❌ Se muestran fotos de un concepto diferente a la palabra
- [ ] ❌ El audio se reproduce en el idioma incorrecto
- [ ] ❌ Las imágenes no se cargan o muestran error
- [ ] ❌ La app se congela o se vuelve lenta al cambiar idioma

## 🔍 Herramientas de Depuración

### Ver Logs en la Consola

1. **En navegador web**:
   - F12 → Consola
   - Busca mensajes con estos emojis:
     - 🌐 Cambios de idioma
     - 📚 Carga de letras
     - 📷 Carga de imágenes
     - ✅ Operaciones exitosas
     - ❌ Errores

2. **En Android con Chrome**:
   - Conecta el dispositivo por USB
   - Abre `chrome://inspect` en Chrome de escritorio
   - Selecciona tu app
   - Ve a la consola

3. **En iOS con Safari**:
   - Habilita el modo desarrollador en Safari (Preferencias → Avanzado)
   - Conecta el dispositivo
   - Safari → Desarrollador → [Tu dispositivo] → [Tu app]

### Verificar Archivos Descargados

Para ver qué imágenes están descargadas:

1. Ve a **Configuración**
2. Mira el contador: "X de 78 imágenes descargadas"
3. Presiona **"Ver Diagnóstico"** (si está disponible)
4. Verás la lista de todas las imágenes con su estado

### Limpiar Caché

Si algo no funciona correctamente:

1. Ve a **Configuración**
2. Presiona **"Limpiar Caché"**
3. Confirma la acción
4. Las imágenes descargadas se eliminarán
5. Puedes volver a descargarlas

## 📊 Resultados Esperados por Escenario

| Escenario | Idioma Actual | Imágenes Descargadas | Resultado Esperado |
|-----------|---------------|---------------------|-------------------|
| 1 | Español | Ninguna | Palabras ES + Emojis |
| 2 | Inglés | Ninguna | Palabras EN + Emojis |
| 3 | Español | Solo ES | Palabras ES + Fotos ES |
| 4 | Inglés | Solo ES | Palabras EN + Emojis |
| 5 | Español | Solo EN | Palabras ES + Emojis |
| 6 | Inglés | Solo EN | Palabras EN + Fotos EN |
| 7 | Español | ES + EN | Palabras ES + Fotos ES |
| 8 | Inglés | ES + EN | Palabras EN + Fotos EN |

## 🐛 Problemas Comunes y Soluciones

### Problema: Las imágenes no cambian al cambiar idioma

**Solución**: 
1. Verifica que tengas imágenes descargadas para ese idioma
2. Si solo descargaste en un idioma, es normal que el otro muestre emojis
3. Descarga imágenes también en el otro idioma

### Problema: Se muestran palabras en inglés pero fotos de español

**Solución**:
1. Esto indica un bug
2. Reporta con screenshots
3. Intenta limpiar caché y volver a descargar

### Problema: La app se congela al cambiar idioma

**Solución**:
1. Cierra y vuelve a abrir la app
2. Limpia caché
3. Reporta el problema con logs de consola

### Problema: No se descargan las imágenes

**Solución**:
1. Verifica tu conexión a internet
2. Asegúrate de tener espacio en el dispositivo
3. Las imágenes son ~20MB por idioma
4. Revisa los logs en consola para ver errores específicos

## 📝 Template de Reporte de Bugs

Si encuentras un problema, reporta usando este formato:

```
**Descripción del problema:**
[Describe qué esperabas vs qué pasó]

**Pasos para reproducir:**
1. [Paso 1]
2. [Paso 2]
3. [Paso 3]

**Configuración:**
- Idioma actual: [Español/Inglés]
- Estilo de imagen: [Emoji/Fotos Reales/Dibujos]
- Nivel: [1/2/3]
- Imágenes descargadas: [Ninguna/Solo ES/Solo EN/Ambos]

**Screenshots:**
[Adjunta capturas de pantalla]

**Logs de consola:**
[Copia los mensajes relevantes de la consola]
```

## 🎯 Criterios de Éxito

La implementación se considera exitosa si:

✅ **Todos** los escenarios de la tabla de resultados funcionan correctamente
✅ **No** hay mezcla de contenido entre idiomas
✅ El cambio de idioma es **instantáneo** y **sin errores**
✅ Las imágenes descargadas **persisten** entre sesiones
✅ El audio se reproduce en el **idioma correcto**
✅ Los niveles funcionan **independientemente** del idioma

---

**Fecha de implementación**: ${new Date().toLocaleDateString()}
**Versión**: 1.0.0

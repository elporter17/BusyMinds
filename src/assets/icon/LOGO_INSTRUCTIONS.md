# Logo Instructions

## Required Action
Por favor, guarda la imagen del logo de Busy Minds (el cerebro colorido con las estrellas) como:

**Ubicación**: `busy-minds-logo.png` en esta carpeta (`src/assets/icon/`)

## Archivos que necesitas
1. `busy-minds-logo.png` - Logo principal (mínimo 512x512px recomendado)

## Referencias actuales del logo:
- `README.md` - línea con la imagen del logo
- `src/index.html` - favicon 
- Los iconos de la app móvil también deben ser actualizados cuando generes las plataformas

## Generación de iconos para móvil
Una vez que tengas el logo, puedes generar todos los tamaños necesarios con:

```bash
npm install -g @capacitor/assets
npx capacitor-assets generate --iconBackgroundColor '#FFFFFF' --iconBackgroundColorDark '#000000'
```

Esto generará automáticamente todos los tamaños de iconos para iOS y Android.

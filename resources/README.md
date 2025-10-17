# Resources Directory

This directory contains the source assets for generating app icons and splash screens.

## Required Files

### Icon (Required)
- **File**: `icon.png`
- **Minimum Size**: 1024x1024px
- **Format**: PNG with transparency
- **Purpose**: App icon for iOS and Android

### Splash Screen (Optional)
- **File**: `splash.png`
- **Minimum Size**: 2732x2732px
- **Format**: PNG
- **Purpose**: Launch screen

## How to Generate Assets

Once you place your `icon.png` file in this directory, run:

```bash
npx @capacitor/assets generate
```

This will automatically generate all required icon sizes for:
- iOS (App Icons, Settings Icons, Spotlight, etc.)
- Android (mipmap densities: ldpi, mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi)

## Current Setup

1. **Save the Busy Minds logo** as `icon.png` in this directory
2. The logo should be 1024x1024px minimum
3. Make sure it has a transparent background or solid color
4. Run the generate command

## Background Colors (Optional)

You can specify background colors for adaptive icons:

```bash
npx @capacitor/assets generate --iconBackgroundColor '#FFFFFF' --iconBackgroundColorDark '#000000'
```

- Light theme background: White (#FFFFFF)
- Dark theme background: Black (#000000)

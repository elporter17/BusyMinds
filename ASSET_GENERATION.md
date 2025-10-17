# 🎨 Asset Generation Guide

## 📁 Directory Structure

The `@capacitor/assets` tool expects the following structure:

```
resources/
├── icon.png          (1024x1024px minimum - REQUIRED)
└── splash.png        (2732x2732px minimum - OPTIONAL)
```

## 🖼️ Icon Requirements

### Busy Minds Logo
You need to save the Busy Minds logo (the colorful brain image) as:
- **Location**: `resources/icon.png`
- **Size**: 1024x1024 pixels (minimum)
- **Format**: PNG
- **Background**: Can be transparent or white

## 🚀 Steps to Set Up

### 1. Save the Logo
Save your Busy Minds logo image as `icon.png` in the `resources/` directory.

### 2. Generate All Icons
Run the following command from the project root:

```bash
npx @capacitor/assets generate
```

### 3. With Custom Background (Recommended for Android Adaptive Icons)
```bash
npx @capacitor/assets generate --iconBackgroundColor '#F5F5F5' --iconBackgroundColorDark '#1A1A1A'
```

## 📱 What Gets Generated

This will automatically create:

### iOS Icons
- AppIcon (all sizes)
- Settings icons
- Spotlight icons
- Notification icons

### Android Icons
- mipmap-ldpi (36x36)
- mipmap-mdpi (48x48)
- mipmap-hdpi (72x72)
- mipmap-xhdpi (96x96)
- mipmap-xxhdpi (144x144)
- mipmap-xxxhdpi (192x192)
- Adaptive icon layers (foreground & background)

## ✅ After Generation

The command will create/update:
- `android/app/src/main/res/` - Android icons
- `ios/App/App/Assets.xcassets/` - iOS icons
- Web manifest icons (if configured)

## 🔧 Troubleshooting

**Error: "Asset directory not found"**
- Make sure you're running the command from the project root
- Ensure the `resources/` directory exists
- Verify `icon.png` is present in `resources/`

**Error: "Image too small"**
- Your icon.png must be at least 1024x1024px
- Use a higher resolution source image

## 📝 Next Steps

1. Place your logo as `resources/icon.png`
2. Run `npx @capacitor/assets generate`
3. Commit the generated icons
4. Rebuild your app with `ionic capacitor sync`

---

**Note**: The logo in `src/assets/icon/busy-minds-logo.png` is for the web app/README. The `resources/icon.png` is for generating native mobile app icons.

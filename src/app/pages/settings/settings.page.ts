import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { ImageStyleService, ImageStyle, Level } from '../../services/image-style.service';
import { NumbersDataService } from '../../services/numbers-data.service';
import { VoiceService } from '../../services/voice.service';
import { ToastController, LoadingController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false
})
export class SettingsPage implements OnInit {
  currentImageStyle: ImageStyle = 'emoji';
  currentLevel: Level = 1;
  language: 'es' | 'en' = 'es';
  kioskMode: boolean = false;
  appVersion: string = '1.0.0';

  translations = {
    title: {
      es: 'Configuración',
      en: 'Settings'
    },
    imageStyle: {
      es: 'Estilo de Imágenes',
      en: 'Image Style'
    },
    level: {
      es: 'Nivel de Dificultad',
      en: 'Difficulty Level'
    },
    levelDescription: {
      es: 'Selecciona el nivel para cambiar las palabras del abecedario y el rango de números',
      en: 'Select the level to change the alphabet words and number range'
    },
    downloadImages: {
      es: 'Descargar Imágenes Reales',
      en: 'Download Real Images'
    },
    downloadDescription: {
      es: 'Descarga imágenes reales de Pixabay en AMBOS idiomas (156 imágenes: 78 español + 78 inglés, ~40MB total)',
      en: 'Download real images from Pixabay in BOTH languages (156 images: 78 Spanish + 78 English, ~40MB total)'
    },
    downloadButton: {
      es: 'Descargar Ahora',
      en: 'Download Now'
    },
    clearCache: {
      es: 'Limpiar Caché',
      en: 'Clear Cache'
    },
    downloading: {
      es: 'Descargando...',
      en: 'Downloading...'
    },
    downloadComplete: {
      es: '✅ Descarga completada',
      en: '✅ Download complete'
    },
    downloadError: {
      es: '❌ Error en la descarga',
      en: '❌ Download error'
    },
    confirmClear: {
      es: '¿Eliminar todas las imágenes descargadas?',
      en: 'Delete all downloaded images?'
    },
    cancel: {
      es: 'Cancelar',
      en: 'Cancel'
    },
    confirm: {
      es: 'Confirmar',
      en: 'Confirm'
    },
    cacheCleared: {
      es: 'Caché limpiado',
      en: 'Cache cleared'
    },
    kioskMode: {
      es: 'Modo Bloqueo',
      en: 'Kiosk Mode'
    },
    kioskDescription: {
      es: 'Bloquea la app para evitar salidas accidentales',
      en: 'Lock the app to prevent accidental exits'
    },
    kioskActive: {
      es: 'Activar Modo Bloqueo',
      en: 'Enable Kiosk Mode'
    },
    kioskInfo: {
      es: 'Mantén presionado el botón de volver durante 3 segundos para desbloquear',
      en: 'Press and hold the back button for 3 seconds to unlock'
    },
    emoji: {
      es: 'Emojis',
      en: 'Emojis'
    },
    real: {
      es: 'Fotos Reales',
      en: 'Real Photos'
    },
    drawing: {
      es: 'Dibujos',
      en: 'Drawings'
    },
    description: {
      es: 'Selecciona cómo quieres ver las imágenes en las secciones de aprendizaje',
      en: 'Select how you want to see images in learning sections'
    },
    level1: {
      es: 'Nivel 1',
      en: 'Level 1'
    },
    level2: {
      es: 'Nivel 2',
      en: 'Level 2'
    },
    level3: {
      es: 'Nivel 3',
      en: 'Level 3'
    }
  };

  constructor(
    private router: Router,
    private languageService: LanguageService,
    private imageStyleService: ImageStyleService,
    private numbersDataService: NumbersDataService,
    private voice: VoiceService,
    private toastController: ToastController,
    private loadingController: LoadingController,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    // Suscribirse al idioma
    this.languageService.currentLanguage$.subscribe(lang => {
      console.log(`🌐 settings.page: Detectado cambio de idioma a ${lang}`);
      this.language = lang;
      
      // Sincronizar con ImageStyleService
      this.imageStyleService.setLanguage(lang);
      
      // Sincronizar con NumbersDataService
      this.numbersDataService.setLanguage(lang);
    });

    // Suscribirse a los cambios de estilo
    this.imageStyleService.imageStyle$.subscribe(style => {
      this.currentImageStyle = style;
    });

    // Suscribirse a los cambios de nivel
    this.imageStyleService.level$.subscribe(level => {
      this.currentLevel = level;
    });

    // Cargar modo kiosko
    const savedKioskMode = localStorage.getItem('kioskMode');
    this.kioskMode = savedKioskMode === 'true';
  }

  getText(key: string): string {
    return this.translations[key as keyof typeof this.translations][this.language];
  }

  selectImageStyle(style: ImageStyle) {
    this.imageStyleService.setImageStyle(style);
  }

  selectLevel(level: Level) {
    this.imageStyleService.setLevel(level);
    this.numbersDataService.setLevel(level);
  }

  toggleKioskMode() {
    this.kioskMode = !this.kioskMode;
    localStorage.setItem('kioskMode', this.kioskMode.toString());
    window.dispatchEvent(new CustomEvent('kioskModeChanged', { detail: this.kioskMode }));
  }

  /**
   * Reproduce un ejemplo de la voz: «A… Avión» o «A… Airplane»
   */
  testVoice() {
    const word = this.imageStyleService.getWordForLetter('A');
    this.voice.speakLetterAndWord('A', word, this.language);
  }
}

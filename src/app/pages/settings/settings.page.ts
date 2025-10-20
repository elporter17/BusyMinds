import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { ImageStyleService, ImageStyle, Level } from '../../services/image-style.service';
import { NumbersDataService } from '../../services/numbers-data.service';
import { ImageCacheService } from '../../services/image-cache.service';
import { ProfessionalSpeechService } from '../../services/professional-speech.service';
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
  downloadProgress: number = 0;
  isDownloading: boolean = false;
  downloadedCount: number = 0;
  totalCount: number = 78;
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
    private imageCacheService: ImageCacheService,
    private professionalSpeechService: ProfessionalSpeechService,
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
      
      // Sincronizar con ImageCacheService
      this.imageCacheService.setLanguage(lang);
      
      // Actualizar conteo de imágenes descargadas para el nuevo idioma
      this.updateDownloadedCount();
    });

    // Suscribirse a los cambios de estilo
    this.imageStyleService.imageStyle$.subscribe(style => {
      this.currentImageStyle = style;
    });

    // Suscribirse a los cambios de nivel
    this.imageStyleService.level$.subscribe(level => {
      this.currentLevel = level;
    });

    // Suscribirse al progreso de descarga
    this.imageCacheService.downloadProgress$.subscribe(progress => {
      this.downloadProgress = progress;
    });

    // Actualizar conteo de imágenes descargadas
    this.updateDownloadedCount();

    // Cargar modo kiosko
    const savedKioskMode = localStorage.getItem('kioskMode');
    this.kioskMode = savedKioskMode === 'true';
  }

  updateDownloadedCount() {
    this.downloadedCount = this.imageCacheService.getDownloadedImagesCount();
    this.totalCount = this.imageCacheService.getTotalImagesCount();
    
    const esCount = this.imageCacheService.getDownloadedImagesCountByLanguage('es');
    const enCount = this.imageCacheService.getDownloadedImagesCountByLanguage('en');
    
    console.log(`📊 Imágenes descargadas: Total=${this.downloadedCount}/${this.totalCount}, ES=${esCount}/78, EN=${enCount}/78`);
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

  async downloadImages() {
    if (this.isDownloading) return;

    const loading = await this.loadingController.create({
      message: this.language === 'es' 
        ? 'Buscando y descargando imágenes en ESPAÑOL e INGLÉS...' 
        : 'Searching and downloading images in SPANISH and ENGLISH...',
      spinner: 'crescent',
      backdropDismiss: false
    });

    await loading.present();
    this.isDownloading = true;

    try {
      console.log('🚀 Iniciando descarga automática desde Pixabay en AMBOS idiomas...');
      console.log(`🌐 Idioma de interfaz actual: ${this.language}`);
      
      // Obtener ambas bases de datos (español e inglés)
      const currentLang = this.language;
      
      // Base de datos en español
      this.imageStyleService.setLanguage('es');
      const letterDatabaseES = this.imageStyleService.getLetterDatabase();
      console.log(`📚 Base de datos ESPAÑOL cargada: ${letterDatabaseES.length} letras`);
      
      // Base de datos en inglés
      this.imageStyleService.setLanguage('en');
      const letterDatabaseEN = this.imageStyleService.getLetterDatabase();
      console.log(`📚 Base de datos INGLÉS cargada: ${letterDatabaseEN.length} letras`);
      
      // Restaurar idioma de interfaz
      this.imageStyleService.setLanguage(currentLang);
      
      // Descargar imágenes en AMBOS idiomas
      await this.imageCacheService.searchAndDownloadAllImages(letterDatabaseES, letterDatabaseEN);
      
      await loading.dismiss();
      this.updateDownloadedCount();
      
      const esCount = this.imageCacheService.getDownloadedImagesCountByLanguage('es');
      const enCount = this.imageCacheService.getDownloadedImagesCountByLanguage('en');
      
      const toast = await this.toastController.create({
        message: this.getText('downloadComplete') + `\n🇪🇸 Español: ${esCount}/78\n🇺🇸 English: ${enCount}/78\n📊 Total: ${this.downloadedCount}/156`,
        duration: 5000,
        position: 'bottom',
        color: 'success'
      });
      toast.present();
    } catch (error) {
      console.error('❌ Error en descarga:', error);
      await loading.dismiss();
      
      const toast = await this.toastController.create({
        message: this.getText('downloadError') + ': ' + (error as any).message,
        duration: 3000,
        position: 'bottom',
        color: 'danger'
      });
      toast.present();
    } finally {
      this.isDownloading = false;
    }
  }

  async clearCache() {
    const alert = await this.alertController.create({
      header: this.getText('confirmClear'),
      message: this.language === 'es' 
        ? 'Esto eliminará todas las imágenes descargadas. Las URLs de Pixabay se mantendrán para futuras descargas más rápidas.'
        : 'This will delete all downloaded images. Pixabay URLs will be kept for faster future downloads.',
      buttons: [
        {
          text: this.getText('cancel'),
          role: 'cancel'
        },
        {
          text: this.getText('confirm'),
          handler: async () => {
            const loading = await this.loadingController.create({
              message: this.language === 'es' ? 'Limpiando caché...' : 'Clearing cache...',
              spinner: 'crescent'
            });
            
            await loading.present();
            
            try {
              await this.imageCacheService.clearCache();
              this.updateDownloadedCount();
              
              await loading.dismiss();
              
              const toast = await this.toastController.create({
                message: this.getText('cacheCleared'),
                duration: 2000,
                position: 'bottom',
                color: 'success'
              });
              toast.present();
            } catch (error) {
              await loading.dismiss();
              console.error('Error limpiando caché:', error);
            }
          }
        }
      ]
    });

    await alert.present();
  }

  viewDiagnostic() {
    this.router.navigate(['/diagnostico-imagenes']);
  }

  /**
   * Ejecuta diagnóstico completo del sistema de voz
   */
  async runVoiceDiagnostics() {
    const loading = await this.loadingController.create({
      message: 'Ejecutando diagnóstico de voz...',
      duration: 3000
    });
    await loading.present();

    try {
      // Ejecutar diagnóstico profesional
      await this.professionalSpeechService.runDiagnostics();
      
      // Mostrar información del sistema
      const systemInfo = this.professionalSpeechService.getSystemInfo();
      
      await loading.dismiss();
      
      const alert = await this.alertController.create({
        header: '🔊 Diagnóstico de Voz',
        message: `
          <strong>Sistema:</strong> ${systemInfo.isSupported ? '✅ Disponible' : '❌ No disponible'}<br>
          <strong>Voces totales:</strong> ${systemInfo.totalVoices}<br>
          <strong>Español:</strong> ${systemInfo.spanishVoices} voces<br>
          <strong>Inglés:</strong> ${systemInfo.englishVoices} voces<br>
          <strong>Mejor ES:</strong> ${systemInfo.bestSpanishVoice}<br>
          <strong>Mejor EN:</strong> ${systemInfo.bestEnglishVoice}<br>
          <strong>Estado:</strong> ${systemInfo.isInitialized ? '✅ Listo' : '⚠️ Inicializando'}
        `,
        buttons: ['OK']
      });
      
      await alert.present();
      
    } catch (error) {
      await loading.dismiss();
      console.error('Error en diagnóstico de voz:', error);
      
      const errorAlert = await this.alertController.create({
        header: '❌ Error en Diagnóstico',
        message: 'No se pudo completar el diagnóstico de voz. Consulta la consola para más detalles.',
        buttons: ['OK']
      });
      
      await errorAlert.present();
    }
  }

  /**
   * Prueba rápida de las letras problemáticas
   */
  async testProblematicLetters() {
    const problematicLetters = ['V', 'B', 'G', 'H', 'Y'];
    
    const loading = await this.loadingController.create({
      message: 'Probando letras problemáticas...',
      duration: 8000
    });
    await loading.present();

    try {
      for (const letter of problematicLetters) {
        console.log(`🧪 Probando letra problemática: ${letter}`);
        await this.professionalSpeechService.speakLetter(letter, this.language);
        await new Promise(resolve => setTimeout(resolve, 1500)); // Pausa entre letras
      }
      
      await loading.dismiss();
      
      const toast = await this.toastController.create({
        message: '✅ Prueba de letras problemáticas completada. Revisa la consola para detalles.',
        duration: 3000,
        color: 'success'
      });
      await toast.present();
      
    } catch (error) {
      await loading.dismiss();
      console.error('Error en prueba de letras:', error);
      
      const toast = await this.toastController.create({
        message: '❌ Error en la prueba de letras',
        duration: 3000,
        color: 'danger'
      });
      await toast.present();
    }
  }

  /**
   * Obtiene información detallada de las voces
   */
  async showVoiceDetails() {
    const systemInfo = this.professionalSpeechService.getSystemInfo();
    
    const alert = await this.alertController.create({
      header: '📊 Detalles del Sistema TTS',
      message: `
        <div style="text-align: left;">
          <p><strong>🔊 Soporte TTS:</strong> ${systemInfo.isSupported ? '✅ Sí' : '❌ No'}</p>
          <p><strong>📱 Inicializado:</strong> ${systemInfo.isInitialized ? '✅ Sí' : '⚠️ No'}</p>
          <p><strong>🎵 Total de voces:</strong> ${systemInfo.totalVoices}</p>
          <p><strong>🇪🇸 Voces español:</strong> ${systemInfo.spanishVoices}</p>
          <p><strong>🇺🇸 Voces inglés:</strong> ${systemInfo.englishVoices}</p>
          <p><strong>🏆 Mejor español:</strong><br><small>${systemInfo.bestSpanishVoice}</small></p>
          <p><strong>🏆 Mejor inglés:</strong><br><small>${systemInfo.bestEnglishVoice}</small></p>
        </div>
      `,
      buttons: [
        {
          text: '🧪 Ejecutar Diagnóstico',
          handler: () => {
            this.runVoiceDiagnostics();
          }
        },
        {
          text: '🔤 Probar Letras',
          handler: () => {
            this.testProblematicLetters();
          }
        },
        {
          text: 'Cerrar',
          role: 'cancel'
        }
      ]
    });
    
    await alert.present();
  }
}

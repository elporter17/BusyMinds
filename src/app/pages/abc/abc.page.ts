import { Component, OnInit, OnDestroy } from '@angular/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { LanguageService } from '../../services/language.service';
import { ImageStyleService, LetterData, WordData, ImageStyle, Level } from '../../services/image-style.service';
import { SpeechService } from '../../services/speech';
import { EnhancedSpeechService } from '../../services/enhanced-speech.service';
import { ProfessionalSpeechService } from '../../services/professional-speech.service';
import { Subscription } from 'rxjs';
import { Location } from '@angular/common';
import { ToastController } from '@ionic/angular';

interface LetterItem {
  letter: string;
  word: string;
  image: string;
}

@Component({
  selector: 'app-abc',
  templateUrl: './abc.page.html',
  styleUrls: ['./abc.page.scss'],
  standalone: false,
})
export class AbcPage implements OnInit, OnDestroy {

  language: 'es' | 'en' = 'es';
  selectedLetter: LetterItem | null = null;
  currentImageStyle: ImageStyle = 'emoji';
  currentLevel: Level = 1;
  letters: LetterItem[] = [];
  kioskMode: boolean = false;
  backButtonPressStart: number = 0;
  backButtonTimer: any;
  isLoadingImages: boolean = false;
  
  private languageSubscription?: Subscription;
  private imageStyleSubscription?: Subscription;
  private levelSubscription?: Subscription;

  constructor(
    public languageService: LanguageService,
    private imageStyleService: ImageStyleService,
    private speechService: SpeechService,
    private enhancedSpeechService: EnhancedSpeechService,
    private professionalSpeechService: ProfessionalSpeechService,
    private location: Location,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    // Cargar modo kiosko
    const savedKioskMode = localStorage.getItem('kioskMode');
    this.kioskMode = savedKioskMode === 'true';

    // Escuchar cambios en modo kiosko
    window.addEventListener('kioskModeChanged', (event: any) => {
      this.kioskMode = event.detail;
    });

    // Subscribe to language changes
    this.languageSubscription = this.languageService.currentLanguage$.subscribe(async lang => {
      console.log(`🌐 abc.page: Detectado cambio de idioma a ${lang}`);
      this.language = lang;
      this.imageStyleService.setLanguage(lang); // Actualizar idioma en el servicio
      
      // Esperar un momento para que los servicios se sincronicen
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Actualizar las letras con el nuevo idioma
      await this.updateLetters();
    });

    // Subscribe to image style changes
    this.imageStyleSubscription = this.imageStyleService.imageStyle$.subscribe(async style => {
      console.log(`🎨 abc.page: Detectado cambio de estilo de imagen a ${style}`);
      this.currentImageStyle = style;
      await this.updateLetters();
    });

    // Subscribe to level changes
    this.levelSubscription = this.imageStyleService.level$.subscribe(async level => {
      console.log(`📊 abc.page: Detectado cambio de nivel a ${level}`);
      this.currentLevel = level;
      await this.updateLetters();
    });

    // Cargar letras inicialmente
    this.updateLetters();
  }

  ngOnDestroy() {
    if (this.languageSubscription) {
      this.languageSubscription.unsubscribe();
    }
    if (this.imageStyleSubscription) {
      this.imageStyleSubscription.unsubscribe();
    }
    if (this.levelSubscription) {
      this.levelSubscription.unsubscribe();
    }
  }

  private async updateLetters() {
    console.log(`🔄 abc.page: Actualizando letras para idioma ${this.language}, estilo ${this.currentImageStyle}, nivel ${this.currentLevel}`);
    this.isLoadingImages = true;
    
    // Obtener las letras del idioma actual
    const allLetters = this.imageStyleService.getAllLetters();
    console.log(`📚 abc.page: Obtenidas ${allLetters.length} letras`);
    
    // Para imágenes reales, necesitamos cargarlas asíncronamente
    if (this.currentImageStyle === 'real') {
      const lettersPromises = allLetters.map(async (letterData) => {
        const word = this.imageStyleService.getWordForLetter(letterData.letter);
        const image = await this.imageStyleService.getImageForWordAsync(word);
        
        console.log(`📷 Letra ${letterData.letter}: palabra="${word}", imagen="${image.substring(0, 50)}..."`);
        
        return {
          letter: letterData.letter,
          word: word,
          image: image
        };
      });
      
      this.letters = await Promise.all(lettersPromises);
    } else {
      // Para emojis y drawings, carga síncrona
      this.letters = allLetters.map(letterData => {
        const word = this.imageStyleService.getWordForLetter(letterData.letter);
        const image = this.imageStyleService.getImageForWord(word);
        
        return {
          letter: letterData.letter,
          word: word,
          image: image
        };
      });
    }

    console.log(`✅ abc.page: ${this.letters.length} letras actualizadas`);

    // Si había una letra seleccionada, actualizarla
    if (this.selectedLetter) {
      const updatedLetter = this.letters.find(l => l.letter === this.selectedLetter!.letter);
      if (updatedLetter) {
        this.selectedLetter = updatedLetter;
        console.log(`🔄 Letra seleccionada actualizada: ${this.selectedLetter.letter} - ${this.selectedLetter.word}`);
      }
    }

    this.isLoadingImages = false;
  }

  selectLetter(letter: LetterItem) {
    this.triggerHaptics();
    this.selectedLetter = letter;
    this.speakLetter(letter);
  }

  speakLetterOnly() {
    if (!this.selectedLetter) return;
    this.triggerHaptics();
    
    // Usar el servicio profesional con máxima calidad
    this.professionalSpeechService.speakLetter(
      this.selectedLetter.letter, 
      this.language
    ).catch(async (error) => {
      console.error('Error con servicio profesional, usando fallback:', error);
      // Triple fallback: Enhanced → Basic → Nativo
      try {
        await this.enhancedSpeechService.speakLetter(this.selectedLetter!.letter, this.language);
      } catch (enhancedError) {
        console.error('Error con servicio enhanced, usando básico:', enhancedError);
        this.speechService.speakLetter(this.selectedLetter!.letter, this.language);
      }
    });
  }

  speakWordOnly() {
    if (!this.selectedLetter) return;
    this.triggerHaptics();
    
    // Usar el servicio profesional para palabras
    this.professionalSpeechService.speakWord(
      this.selectedLetter.word, 
      this.language
    ).catch(async (error) => {
      console.error('Error con servicio profesional, usando fallback:', error);
      // Triple fallback: Enhanced → Basic → Nativo
      try {
        await this.enhancedSpeechService.speakText(this.selectedLetter!.word, this.language);
      } catch (enhancedError) {
        console.error('Error con servicio enhanced, usando básico:', enhancedError);
        this.speechService.speakText(this.selectedLetter!.word, this.language);
      }
    });
  }

  private triggerHaptics() {
    Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
  }

  private speakLetter(letter: LetterItem) {
    // Usar el servicio profesional para la secuencia completa letra-palabra
    this.professionalSpeechService.speakLetterAndWord(
      letter.letter, 
      letter.word, 
      this.language
    ).catch(async (error) => {
      console.error('Error con servicio profesional en secuencia, usando fallback:', error);
      // Triple fallback con servicios anteriores
      try {
        await this.enhancedSpeechService.speakLetterAndWord(letter.letter, letter.word, this.language, 600);
      } catch (enhancedError) {
        console.error('Error con servicio enhanced, usando básico:', enhancedError);
        this.speechService.speakLetterAndWord(letter.letter, letter.word, this.language);
      }
    });
  }

  onBackButtonPress() {
    if (!this.kioskMode) {
      this.location.back();
      return;
    }

    // En modo kiosko, requiere mantener presionado
    this.backButtonPressStart = Date.now();
    this.backButtonTimer = setTimeout(async () => {
      // Después de 3 segundos, permitir salir
      this.location.back();
      const toast = await this.toastController.create({
        message: this.language === 'es' ? '🔓 Desbloqueado' : '🔓 Unlocked',
        duration: 2000,
        position: 'bottom',
        color: 'success'
      });
      toast.present();
    }, 3000);
  }

  onBackButtonRelease() {
    if (!this.kioskMode) return;

    const pressDuration = Date.now() - this.backButtonPressStart;
    
    if (this.backButtonTimer) {
      clearTimeout(this.backButtonTimer);
    }

    if (pressDuration < 3000) {
      // No mantuvo presionado suficiente tiempo
      this.showKioskMessage();
    }
  }

  async showKioskMessage() {
    const toast = await this.toastController.create({
      message: this.language === 'es' 
        ? '🔒 Mantén presionado 3 segundos para salir' 
        : '🔒 Hold for 3 seconds to exit',
      duration: 2000,
      position: 'bottom',
      color: 'warning'
    });
    toast.present();
  }

  isImageUrl(image: string): boolean {
    // Verificar si es una URL (http/https) o data URL (base64)
    return image.startsWith('http') || image.startsWith('data:');
  }

  onImageError(event: any) {
    console.error('Error loading image:', event);
    // No hacer nada, el emoji se mostrará como fallback
  }
}

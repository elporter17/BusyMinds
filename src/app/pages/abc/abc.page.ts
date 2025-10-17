import { Component, OnInit, OnDestroy } from '@angular/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { LanguageService } from '../../services/language.service';
import { ImageStyleService, LetterData, WordData, ImageStyle, Level } from '../../services/image-style.service';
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
    this.languageSubscription = this.languageService.currentLanguage$.subscribe(lang => {
      this.language = lang;
      this.imageStyleService.setLanguage(lang); // Actualizar idioma en el servicio
      this.updateLetters();
    });

    // Subscribe to image style changes
    this.imageStyleSubscription = this.imageStyleService.imageStyle$.subscribe(style => {
      this.currentImageStyle = style;
      this.updateLetters();
    });

    // Subscribe to level changes
    this.levelSubscription = this.imageStyleService.level$.subscribe(level => {
      this.currentLevel = level;
      this.updateLetters();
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
    this.isLoadingImages = true;
    const allLetters = this.imageStyleService.getAllLetters();
    
    // Para imágenes reales, necesitamos cargarlas asíncronamente
    if (this.currentImageStyle === 'real') {
       const lettersPromises = allLetters.map(async (letterData) => {
        const word = this.imageStyleService.getWordForLetter(letterData.letter);
        const image = await this.imageStyleService.getImageForWordAsync(word);
        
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

    // Si había una letra seleccionada, actualizarla
    if (this.selectedLetter) {
      const updatedLetter = this.letters.find(l => l.letter === this.selectedLetter!.letter);
      if (updatedLetter) {
        this.selectedLetter = updatedLetter;
      }
    }

    this.isLoadingImages = false;
  }

  selectLetter(letter: LetterItem) {
    this.triggerHaptics();
    this.selectedLetter = letter;
    // Cancelar cualquier audio que esté sonando
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    this.speakLetter(letter);
  }

  speakLetterOnly() {
    if (!this.selectedLetter) return;
    this.triggerHaptics();
    
    if ('speechSynthesis' in window) {
      // Cancelar cualquier audio anterior
      speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(this.selectedLetter.letter);
      utterance.lang = this.language === 'es' ? 'es-ES' : 'en-US';
      utterance.rate = 0.7;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  }

  speakWordOnly() {
    if (!this.selectedLetter) return;
    this.triggerHaptics();
    
    if ('speechSynthesis' in window) {
      // Cancelar cualquier audio anterior
      speechSynthesis.cancel();
      
      const word = this.selectedLetter.word;
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = this.language === 'es' ? 'es-ES' : 'en-US';
      utterance.rate = 0.8;
      utterance.pitch = 1.0;
      speechSynthesis.speak(utterance);
    }
  }

  private triggerHaptics() {
    Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
  }

  private speakLetter(letter: LetterItem) {
    if ('speechSynthesis' in window) {
      // Primero decir la letra
      const letterUtterance = new SpeechSynthesisUtterance(letter.letter);
      letterUtterance.lang = this.language === 'es' ? 'es-ES' : 'en-US';
      letterUtterance.rate = 0.7;
      letterUtterance.pitch = 1.1;
      
      // Después de la letra, decir la palabra con una pausa
      letterUtterance.onend = () => {
        setTimeout(() => {
          const word = letter.word;
          const wordUtterance = new SpeechSynthesisUtterance(word);
          wordUtterance.lang = this.language === 'es' ? 'es-ES' : 'en-US';
          wordUtterance.rate = 0.8;
          wordUtterance.pitch = 1.0;
          speechSynthesis.speak(wordUtterance);
        }, 400); // Pausa de 400ms entre letra y palabra
      };
      
      speechSynthesis.speak(letterUtterance);
    }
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

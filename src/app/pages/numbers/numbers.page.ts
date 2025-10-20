import { Component, OnInit, OnDestroy } from '@angular/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { LanguageService } from '../../services/language.service';
import { NumbersDataService, NumberData, Level } from '../../services/numbers-data.service';
import { SpeechService } from '../../services/speech';
import { EnhancedSpeechService } from '../../services/enhanced-speech.service';
import { ProfessionalSpeechService } from '../../services/professional-speech.service';
import { Subscription } from 'rxjs';
import { Location } from '@angular/common';
import { ToastController } from '@ionic/angular';

interface NumberItem {
  number: number;
  word: string;
  emoji: string;
  color: string;
}

@Component({
  selector: 'app-numbers',
  templateUrl: './numbers.page.html',
  styleUrls: ['./numbers.page.scss'],
  standalone: false,
})
export class NumbersPage implements OnInit, OnDestroy {
  language: 'es' | 'en' = 'es';
  selectedNumber: NumberItem | null = null;
  currentLevel: Level = 1;
  numbers: NumberItem[] = [];
  kioskMode: boolean = false;
  backButtonPressStart: number = 0;
  backButtonTimer: any;
  
  // Paleta de colores súper vivos y brillantes para niños
  private colorPalette = [
    '#FF1744', // Rojo brillante intenso
    '#00E5FF', // Cyan eléctrico
    '#FFEA00', // Amarillo neón
    '#76FF03', // Verde lima brillante
    '#FF6D00', // Naranja ultra vivo
    '#E040FB', // Púrpura neón
    '#FF4081', // Rosa fuerte
    '#00E676', // Verde esmeralda brillante
    '#2979FF', // Azul eléctrico
    '#FF9100', // Naranja brillante
    '#D500F9', // Magenta intenso
    '#00BFA5', // Turquesa brillante
    '#FFEB3B', // Amarillo sol
    '#F50057', // Rosa fucsia intenso
    '#69F0AE', // Verde menta brillante
    '#448AFF', // Azul royal brillante
    '#FF3D00', // Rojo anaranjado intenso
    '#18FFFF', // Aqua brillante
    '#C6FF00', // Lima neón
    '#FF5722'  // Naranja rojizo vivo
  ];
  
  private languageSubscription?: Subscription;
  private levelSubscription?: Subscription;

  constructor(
    public languageService: LanguageService,
    private numbersDataService: NumbersDataService,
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
      console.log(`🌐 numbers.page: Detectado cambio de idioma a ${lang}`);
      this.language = lang;
      this.numbersDataService.setLanguage(lang);
      
      await new Promise(resolve => setTimeout(resolve, 100));
      this.updateNumbers();
    });

    // Subscribe to level changes
    this.levelSubscription = this.numbersDataService.level$.subscribe(async level => {
      console.log(`📊 numbers.page: Detectado cambio de nivel a ${level}`);
      this.currentLevel = level;
      this.updateNumbers();
    });

    // Cargar números inicialmente
    this.updateNumbers();
  }

  ngOnDestroy() {
    if (this.languageSubscription) {
      this.languageSubscription.unsubscribe();
    }
    if (this.levelSubscription) {
      this.levelSubscription.unsubscribe();
    }
  }

  private updateNumbers() {
    console.log(`🔄 numbers.page: Actualizando números para idioma ${this.language}, nivel ${this.currentLevel}`);
    
    const allNumbers = this.numbersDataService.getNumbers();
    console.log(`📚 numbers.page: Obtenidos ${allNumbers.length} números`);
    
    this.numbers = allNumbers.map((numberData, index) => ({
      number: numberData.number,
      word: this.language === 'es' ? numberData.wordES : numberData.wordEN,
      emoji: numberData.emoji,
      color: this.getColorForNumber(index)
    }));

    console.log(`✅ numbers.page: ${this.numbers.length} números actualizados`);

    // Si había un número seleccionado, actualizarlo
    if (this.selectedNumber) {
      const updatedNumber = this.numbers.find(n => n.number === this.selectedNumber!.number);
      if (updatedNumber) {
        this.selectedNumber = updatedNumber;
        console.log(`🔄 Número seleccionado actualizado: ${this.selectedNumber.number} - ${this.selectedNumber.word}`);
      }
    }
  }

  selectNumber(number: NumberItem) {
    this.triggerHaptics();
    this.selectedNumber = number;
    this.speakNumber(number);
  }

  speakNumberOnly() {
    if (!this.selectedNumber) return;
    this.triggerHaptics();
    
    // Usar el servicio profesional para números
    this.professionalSpeechService.speakNumber(
      this.selectedNumber.number.toString(), 
      this.language
    ).catch(async (error) => {
      console.error('Error con servicio profesional para número, usando fallback:', error);
      // Triple fallback
      try {
        await this.enhancedSpeechService.speakText(this.selectedNumber!.number.toString(), this.language);
      } catch (enhancedError) {
        console.error('Error con servicio enhanced, usando básico:', enhancedError);
        this.speechService.speakText(this.selectedNumber!.number.toString(), this.language);
      }
    });
  }

  speakWordOnly() {
    if (!this.selectedNumber) return;
    this.triggerHaptics();
    
    // Usar el servicio profesional para palabras de números
    this.professionalSpeechService.speakWord(
      this.selectedNumber.word, 
      this.language
    ).catch(async (error) => {
      console.error('Error con servicio profesional para palabra, usando fallback:', error);
      // Triple fallback
      try {
        await this.enhancedSpeechService.speakText(this.selectedNumber!.word, this.language);
      } catch (enhancedError) {
        console.error('Error con servicio enhanced, usando básico:', enhancedError);
        this.speechService.speakText(this.selectedNumber!.word, this.language);
      }
    });
  }

  private triggerHaptics() {
    Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
  }

  private getColorForNumber(index: number): string {
    // Ciclar a través de la paleta de colores
    return this.colorPalette[index % this.colorPalette.length];
  }

  private speakNumber(number: NumberItem) {
    // Usar el servicio profesional para pronunciar la palabra del número
    this.professionalSpeechService.speakWord(
      number.word, 
      this.language
    ).catch(async (error) => {
      console.error('Error con servicio profesional, usando fallback:', error);
      // Triple fallback
      try {
        await this.enhancedSpeechService.speakText(number.word, this.language);
      } catch (enhancedError) {
        console.error('Error con servicio enhanced, usando básico:', enhancedError);
        this.speechService.speakText(number.word, this.language);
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
    if (pressDuration < 3000) {
      clearTimeout(this.backButtonTimer);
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
}

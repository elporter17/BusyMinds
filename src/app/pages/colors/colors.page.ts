import { Component, OnInit, OnDestroy } from '@angular/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { LanguageService } from '../../services/language.service';
import { Subscription } from 'rxjs';

interface ColorItem {
  color: string;
  name: string;
  nameEN: string;
}

@Component({
  selector: 'app-colors',
  templateUrl: './colors.page.html',
  styleUrls: ['./colors.page.scss'],
  standalone: false,
})
export class ColorsPage implements OnInit, OnDestroy {
  
  currentColor: ColorItem = { color: '#ffffff', name: 'Blanco', nameEN: 'White' };
  language: 'es' | 'en' = 'es';
  private languageSubscription?: Subscription;
  
  colors: ColorItem[] = [
    { color: '#FF0000', name: 'Rojo', nameEN: 'Red' },
    { color: '#00FF00', name: 'Verde', nameEN: 'Green' },
    { color: '#0000FF', name: 'Azul', nameEN: 'Blue' },
    { color: '#FFFF00', name: 'Amarillo', nameEN: 'Yellow' },
    { color: '#FF00FF', name: 'Magenta', nameEN: 'Magenta' },
    { color: '#00FFFF', name: 'Cian', nameEN: 'Cyan' },
    { color: '#FFA500', name: 'Naranja', nameEN: 'Orange' },
    { color: '#800080', name: 'Púrpura', nameEN: 'Purple' },
    { color: '#FFC0CB', name: 'Rosa', nameEN: 'Pink' },
    { color: '#A52A2A', name: 'Marrón', nameEN: 'Brown' },
    { color: '#000000', name: 'Negro', nameEN: 'Black' },
    { color: '#FFFFFF', name: 'Blanco', nameEN: 'White' }
  ];

  constructor(public languageService: LanguageService) { }

  ngOnInit() {
    this.selectRandomColor();
    
    // Subscribe to language changes
    this.languageSubscription = this.languageService.currentLanguage$.subscribe(lang => {
      this.language = lang;
    });
  }

  ngOnDestroy() {
    if (this.languageSubscription) {
      this.languageSubscription.unsubscribe();
    }
  }

  async onScreenTap() {
    this.triggerHaptics();
    this.selectRandomColor();
    // Cancelar cualquier audio anterior antes de hablar
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    this.speakColorName();
  }

  selectRandomColor() {
    const randomIndex = Math.floor(Math.random() * this.colors.length);
    this.currentColor = this.colors[randomIndex];
  }

  getCurrentColorName(): string {
    return this.language === 'es' ? this.currentColor.name : this.currentColor.nameEN;
  }

  getInstructions(): string {
    return this.language === 'es' 
      ? '¡Toca la pantalla para cambiar de color!' 
      : 'Tap the screen to change colors!';
  }

  private triggerHaptics() {
    Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});
  }

  private speakColorName() {
    // Web Speech API para pronunciar el color
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(this.getCurrentColorName());
      utterance.lang = this.language === 'es' ? 'es-ES' : 'en-US';
      utterance.rate = 0.8;
      utterance.pitch = 1.2;
      speechSynthesis.speak(utterance);
    }
  }
}

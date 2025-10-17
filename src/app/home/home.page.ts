import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { LanguageService } from '../services/language.service';

interface Translations {
  [key: string]: {
    es: string;
    en: string;
  };
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  private translations: Translations = {
    title: { es: 'Mi App Educativa', en: 'My Educational App' },
    greeting: { es: '¡Hola! 👋', en: 'Hello! 👋' },
    subtitle: { es: '¿Qué quieres aprender hoy?', en: 'What do you want to learn today?' },
    abc: { es: 'Letras del abecedario', en: 'Letters of the alphabet' },
    numbers: { es: 'Números', en: 'Numbers' },
    numbersDesc: { es: 'Aprender a contar', en: 'Learn to count' },
    colors: { es: 'Colores', en: 'Colors' },
    colorsDesc: { es: 'Mundo de colores', en: 'World of colors' },
    animals: { es: 'Animales', en: 'Animals' },
    animalsDesc: { es: 'Conoce los animales', en: 'Meet the animals' },
    food: { es: 'Comida', en: 'Food' },
    foodDesc: { es: 'Frutas y verduras', en: 'Fruits and vegetables' },
    settings: { es: 'Configuración', en: 'Settings' },
    settingsDesc: { es: 'Personaliza la app', en: 'Customize the app' },
    donate: { es: 'Donar', en: 'Donate' },
    donateDesc: { es: 'Apoya este proyecto', en: 'Support this project' },
    comingSoon: { es: '¡Próximamente!', en: 'Coming soon!' },
    comingSoonMessage: { es: '🎉 ¡Muy pronto tendremos más juegos para ti!', en: '🎉 More games coming soon!' }
  };

  constructor(
    private router: Router,
    private toastController: ToastController,
    public languageService: LanguageService
  ) {}

  getText(key: string): string {
    const lang = this.languageService.getCurrentLanguage();
    return this.translations[key]?.[lang] || '';
  }

  async navigateTo(route: string) {
    // Haptic feedback sin await para eliminar delay
    this.triggerHaptics();
    
    // Navigate immediately
    this.router.navigate([route]);
  }

  async comingSoon() {
    this.triggerHaptics();
    
    const toast = await this.toastController.create({
      message: this.getText('comingSoonMessage'),
      duration: 2000,
      position: 'bottom',
      color: 'primary'
    });
    toast.present();
  }

  toggleLanguage() {
    this.triggerHaptics();
    this.languageService.toggleLanguage();
  }

  openDonation() {
    this.triggerHaptics();
    // Open PayPal donation page
    window.open('https://www.paypal.com/paypalme/edav17', '_blank');
  }

  private triggerHaptics() {
    // Fire and forget - no await to prevent delay
    Haptics.impact({ style: ImpactStyle.Light }).catch(() => {
      // Haptics may not be available on web
    });
  }
}

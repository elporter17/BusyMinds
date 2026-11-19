import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { LanguageService } from '../services/language.service';
import { environment } from '../../environments/environment';

interface Translations {
  [key: string]: {
    es: string;
    en: string;
  };
}
//enviando un cambio
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  
  showInfo = true; // Para el collapsible de información - VISIBLE por defecto para AdSense

  private translations: Translations = {
    title: { es: 'Busy Minds', en: 'Busy Minds' },
    greeting: { es: '¡Hola! 👋', en: 'Hello! 👋' },
    subtitle: { es: '¿Qué quieres aprender hoy?', en: 'What do you want to learn today?' },
    
    // Collapsible Info
    moreInfo: { es: 'Información Educativa', en: 'Educational Information' },
    
    // About Section
    aboutTitle: { es: 'Acerca de Busy Minds', en: 'About Busy Minds' },
    aboutDescription1: { es: 'Busy Minds es una aplicación educativa gratuita diseñada específicamente para niños de 2 a 6 años. Nuestro objetivo es hacer que el aprendizaje sea divertido, interactivo y seguro para los más pequeños.', en: 'Busy Minds is a free educational app designed specifically for children ages 2-6 years. Our goal is to make learning fun, interactive and safe for little ones.' },
    aboutDescription2: { es: 'Con contenido educativo de alta calidad y sin publicidad invasiva, ofrecemos una experiencia de aprendizaje que respeta el desarrollo natural de los niños y cumple con todas las normativas de protección infantil.', en: 'With high-quality educational content and non-invasive advertising, we offer a learning experience that respects children\'s natural development and complies with all child protection regulations.' },
    
    // Features Section
    featureTitle1: { es: 'Aprendizaje Interactivo', en: 'Interactive Learning' },
    featureDesc1: { es: 'Juegos y actividades diseñadas por expertos en educación infantil para maximizar el aprendizaje mediante la diversión.', en: 'Games and activities designed by early childhood education experts to maximize learning through fun.' },
    featureTitle2: { es: 'Desarrollo Cognitivo', en: 'Cognitive Development' },
    featureDesc2: { es: 'Cada actividad está cuidadosamente diseñada para estimular diferentes áreas del desarrollo cognitivo: memoria, atención, razonamiento y creatividad.', en: 'Each activity is carefully designed to stimulate different areas of cognitive development: memory, attention, reasoning and creativity.' },
    featureTitle3: { es: 'Seguro para Niños', en: 'Child-Safe' },
    featureDesc3: { es: 'Cumple con COPPA y todas las regulaciones de privacidad infantil. Sin recopilación de datos personales ni contenido inapropiado.', en: 'Complies with COPPA and all child privacy regulations. No personal data collection or inappropriate content.' },
    featureTitle4: { es: 'Bilingüe', en: 'Bilingual' },
    featureDesc4: { es: 'Disponible en español e inglés para facilitar el aprendizaje de idiomas desde temprana edad.', en: 'Available in Spanish and English to facilitate language learning from an early age.' },
    
    // Benefits Section
    benefitsTitle: { es: 'Beneficios Educativos', en: 'Educational Benefits' },
    benefit1: { es: 'Reconocimiento de letras y fonética básica del abecedario completo', en: 'Letter recognition and basic phonics of the complete alphabet' },
    benefit2: { es: 'Aprendizaje de números del 1 al 50 con ejercicios de conteo', en: 'Learning numbers 1-50 with counting exercises' },
    benefit3: { es: 'Identificación de colores primarios y secundarios en múltiples contextos', en: 'Identification of primary and secondary colors in multiple contexts' },
    benefit4: { es: 'Conocimiento de animales domésticos y salvajes con sonidos reales', en: 'Knowledge of domestic and wild animals with real sounds' },
    benefit5: { es: 'Reconocimiento de frutas, verduras y alimentos saludables', en: 'Recognition of fruits, vegetables and healthy foods' },
    
    // Age Info Section
    ageTitle: { es: 'Edad Recomendada: 2-6 años', en: 'Recommended Age: 2-6 years' },
    ageDescription: { es: 'Nuestros contenidos están específicamente diseñados para las etapas de desarrollo preescolar. Cada actividad respeta los ritmos de aprendizaje naturales y fomenta la autonomía del niño en su proceso educativo.', en: 'Our content is specifically designed for preschool development stages. Each activity respects natural learning rhythms and encourages children\'s autonomy in their educational process.' },
    
    // Menu Items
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

  readonly storeBuild = environment.storeBuild;

  toggleInfo() {
    this.triggerHaptics();
    this.showInfo = !this.showInfo;
  }

  toggleLanguage() {
    this.triggerHaptics();
    this.languageService.toggleLanguage();
  }

  openDonation() {
    this.triggerHaptics();
    // Open PayPal donation page
    if (environment.donationUrl) window.open(environment.donationUrl, '_blank');
  }

  private triggerHaptics() {
    // Fire and forget - no await to prevent delay
    Haptics.impact({ style: ImpactStyle.Light }).catch(() => {
      // Haptics may not be available on web
    });
  }
}

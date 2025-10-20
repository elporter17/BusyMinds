import { Injectable } from '@angular/core';

interface VoiceConfig {
  provider: 'native' | 'google' | 'premium';
  language: 'es' | 'en';
  rate: number;
  pitch: number;
  quality: 'high' | 'medium' | 'low';
}

interface VoicePreference {
  keywords: string[];
  priority: number;
}

@Injectable({
  providedIn: 'root'
})
export class EnhancedSpeechService {
  
  private defaultConfig: VoiceConfig = {
    provider: 'native',
    language: 'es',
    rate: 0.7,
    pitch: 1.1,
    quality: 'high'
  };

  // Mapeo fonético mejorado para español
  private spanishPhonetics: { [key: string]: string } = {
    'A': 'a',
    'B': 'be',
    'C': 'ce',
    'D': 'de',
    'E': 'e',
    'F': 'efe',
    'G': 'gue',
    'H': 'hache',
    'I': 'i',
    'J': 'jota',
    'K': 'ka',
    'L': 'ele',
    'M': 'eme',
    'N': 'ene',
    'Ñ': 'eñe',
    'O': 'o',
    'P': 'pe',
    'Q': 'cu',
    'R': 'erre',
    'S': 'ese',
    'T': 'te',
    'U': 'u',
    'V': 've',
    'W': 'doble ve',
    'X': 'equis',
    'Y': 'ye',
    'Z': 'zeta'
  };

  // Mapeo fonético mejorado para inglés con pronunciación más clara
  private englishPhonetics: { [key: string]: string } = {
    'A': 'ay',
    'B': 'bee',
    'C': 'see',
    'D': 'dee',
    'E': 'ee',
    'F': 'eff',
    'G': 'gee',
    'H': 'aitch',
    'I': 'eye',
    'J': 'jay',
    'K': 'kay',
    'L': 'ell',
    'M': 'emm',
    'N': 'enn',
    'O': 'oh',
    'P': 'pee',
    'Q': 'cue',
    'R': 'arr',
    'S': 'ess',
    'T': 'tee',
    'U': 'you',
    'V': 'vee',
    'W': 'double you',
    'X': 'ex',
    'Y': 'why',
    'Z': 'zee'
  };

  // Preferencias de voces por calidad (de mayor a menor prioridad)
  private voicePreferences: { [key: string]: VoicePreference[] } = {
    'es': [
      { keywords: ['Neural', 'Premium', 'Enhanced', 'Natural'], priority: 100 },
      { keywords: ['Microsoft', 'Google', 'Apple'], priority: 90 },
      { keywords: ['Mónica', 'Esperanza', 'Sabina', 'Jorge', 'Enrique'], priority: 85 },
      { keywords: ['Spanish', 'Spain', 'Mexico', 'Argentina'], priority: 80 },
      { keywords: ['female', 'male'], priority: 70 }
    ],
    'en': [
      { keywords: ['Neural', 'Premium', 'Enhanced', 'Natural'], priority: 100 },
      { keywords: ['Microsoft', 'Google', 'Apple'], priority: 90 },
      { keywords: ['Samantha', 'Alex', 'Victoria', 'Daniel'], priority: 85 },
      { keywords: ['US', 'American', 'United States'], priority: 80 },
      { keywords: ['female', 'male'], priority: 70 }
    ]
  };

  constructor() {
    this.initializeVoiceSystem();
  }

  /**
   * Inicializa el sistema de voces y muestra información detallada
   */
  private async initializeVoiceSystem(): Promise<void> {
    if (!('speechSynthesis' in window)) {
      console.warn('🔊 Speech Synthesis no soportado en este navegador');
      return;
    }

    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      console.log(`🔊 Sistema de Voz Inicializado - ${voices.length} voces disponibles`);
      
      // Mostrar mejores voces para cada idioma
      console.log('📢 Mejores voces por idioma:');
      const bestSpanish = this.getBestVoice('es');
      const bestEnglish = this.getBestVoice('en');
      
      if (bestSpanish) {
        console.log(`🇪🇸 Español: ${bestSpanish.name} (${bestSpanish.lang}) - ${bestSpanish.localService ? 'Local' : 'Remoto'}`);
      }
      
      if (bestEnglish) {
        console.log(`🇺🇸 Inglés: ${bestEnglish.name} (${bestEnglish.lang}) - ${bestEnglish.localService ? 'Local' : 'Remoto'}`);
      }
    };

    // Las voces se cargan de forma asíncrona en algunos navegadores
    if (speechSynthesis.getVoices().length === 0) {
      speechSynthesis.addEventListener('voiceschanged', loadVoices);
      // Timeout de seguridad
      setTimeout(loadVoices, 1000);
    } else {
      loadVoices();
    }
  }

  /**
   * Método principal para pronunciar letras con la mejor calidad disponible
   */
  async speakLetter(letter: string, language: 'es' | 'en' = 'es', config?: Partial<VoiceConfig>): Promise<void> {
    const finalConfig = { ...this.defaultConfig, language, ...config };
    
    try {
      return await this.speakWithEnhancedNative(letter, language, finalConfig, true);
    } catch (error) {
      console.error('🔊 Error pronunciando letra:', error);
      throw error;
    }
  }

  /**
   * Pronunciar texto/palabras completas
   */
  async speakText(text: string, language: 'es' | 'en' = 'es', config?: Partial<VoiceConfig>): Promise<void> {
    const finalConfig = { ...this.defaultConfig, language, ...config };
    
    try {
      return await this.speakWithEnhancedNative(text, language, finalConfig, false);
    } catch (error) {
      console.error('🔊 Error pronunciando texto:', error);
      throw error;
    }
  }

  /**
   * Pronunciar letra seguida de palabra con pausa
   */
  async speakLetterAndWord(letter: string, word: string, language: 'es' | 'en' = 'es', pauseMs: number = 500): Promise<void> {
    try {
      await this.speakLetter(letter, language);
      await this.delay(pauseMs);
      await this.speakText(word, language);
    } catch (error) {
      console.error('🔊 Error en secuencia letra-palabra:', error);
      throw error;
    }
  }

  /**
   * Implementación mejorada del TTS nativo con selección inteligente de voces
   */
  private async speakWithEnhancedNative(text: string, language: 'es' | 'en', config: VoiceConfig, isLetter: boolean): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!('speechSynthesis' in window)) {
        reject(new Error('Speech synthesis not supported'));
        return;
      }

      // Detener cualquier síntesis en curso
      this.stop();

      // Preparar el texto (fonético para letras, directo para palabras)
      const finalText = isLetter ? this.getPhoneticText(text, language) : text;
      
      const utterance = new SpeechSynthesisUtterance(finalText);
      
      // Configurar idioma específico con variantes regionales
      utterance.lang = this.getOptimalLanguageCode(language);
      
      // Seleccionar la mejor voz disponible
      const bestVoice = this.getBestVoice(language);
      if (bestVoice) {
        utterance.voice = bestVoice;
        console.log(`🔊 Usando: ${bestVoice.name} para ${isLetter ? 'letra' : 'palabra'}: "${finalText}"`);
      }
      
      // Configurar parámetros optimizados según el tipo de contenido
      if (isLetter) {
        // Configuración para letras: más lento y claro
        utterance.rate = Math.max(0.5, config.rate - 0.2);
        utterance.pitch = config.pitch + 0.1;
        utterance.volume = 1.0;
      } else {
        // Configuración para palabras: ritmo natural
        utterance.rate = config.rate;
        utterance.pitch = config.pitch;
        utterance.volume = 1.0;
      }
      
      // Configurar eventos
      utterance.onend = () => {
        console.log(`✅ Terminó de pronunciar: "${finalText}"`);
        resolve();
      };
      
      utterance.onerror = (event) => {
        console.error('❌ Error en síntesis:', event);
        reject(event);
      };
      
      utterance.onstart = () => {
        console.log(`🎤 Iniciando pronunciación: "${finalText}"`);
      };
      
      // Iniciar síntesis
      speechSynthesis.speak(utterance);
    });
  }

  /**
   * Obtiene el código de idioma más específico disponible
   */
  private getOptimalLanguageCode(language: 'es' | 'en'): string {
    const voices = speechSynthesis.getVoices();
    
    if (language === 'es') {
      // Buscar variantes específicas disponibles
      const availableVariants = ['es-ES', 'es-MX', 'es-AR', 'es-US'];
      for (const variant of availableVariants) {
        if (voices.some(voice => voice.lang === variant)) {
          return variant;
        }
      }
      return 'es-ES'; // Fallback
    } else {
      // Para inglés, priorizar US
      const availableVariants = ['en-US', 'en-GB', 'en-AU'];
      for (const variant of availableVariants) {
        if (voices.some(voice => voice.lang === variant)) {
          return variant;
        }
      }
      return 'en-US'; // Fallback
    }
  }

  /**
   * Algoritmo inteligente para seleccionar la mejor voz
   */
  private getBestVoice(language: 'es' | 'en'): SpeechSynthesisVoice | null {
    const voices = speechSynthesis.getVoices();
    
    if (voices.length === 0) {
      console.warn('🔊 No hay voces disponibles');
      return null;
    }

    // Filtrar voces por idioma
    const languageVoices = voices.filter(voice => {
      if (language === 'es') {
        return voice.lang.startsWith('es');
      } else {
        return voice.lang.startsWith('en');
      }
    });

    if (languageVoices.length === 0) {
      console.warn(`🔊 No hay voces disponibles para ${language}`);
      return null;
    }

    // Calcular puntuación para cada voz
    const scoredVoices = languageVoices.map(voice => {
      let score = 0;
      
      // Bonus por ser voz local (mejor calidad)
      if (voice.localService) {
        score += 50;
      }
      
      // Bonus por ser voz por defecto
      if (voice.default) {
        score += 20;
      }
      
      // Puntuación por palabras clave de calidad
      const preferences = this.voicePreferences[language] || [];
      for (const pref of preferences) {
        for (const keyword of pref.keywords) {
          if (voice.name.toLowerCase().includes(keyword.toLowerCase())) {
            score += pref.priority;
            break; // Solo una vez por categoría
          }
        }
      }
      
      return { voice, score };
    });

    // Ordenar por puntuación descendente
    scoredVoices.sort((a, b) => b.score - a.score);
    
    const bestVoice = scoredVoices[0].voice;
    console.log(`🏆 Mejor voz seleccionada: ${bestVoice.name} (score: ${scoredVoices[0].score})`);
    
    return bestVoice;
  }

  /**
   * Obtiene el texto fonético para una letra
   */
  private getPhoneticText(letter: string, language: 'es' | 'en'): string {
    const upperLetter = letter.toUpperCase();
    
    if (language === 'es') {
      return this.spanishPhonetics[upperLetter] || letter;
    } else {
      return this.englishPhonetics[upperLetter] || letter;
    }
  }

  /**
   * Detiene cualquier reproducción en curso
   */
  stop(): void {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
  }

  /**
   * Función auxiliar para pausas
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Verifica soporte del navegador
   */
  isSupported(): boolean {
    return 'speechSynthesis' in window;
  }

  /**
   * Obtiene información detallada sobre voces disponibles
   */
  getVoiceInfo(): any[] {
    if (!this.isSupported()) return [];
    
    return speechSynthesis.getVoices().map(voice => ({
      name: voice.name,
      lang: voice.lang,
      localService: voice.localService,
      default: voice.default,
      isSpanish: voice.lang.startsWith('es'),
      isEnglish: voice.lang.startsWith('en'),
      quality: voice.localService ? 'high' : 'medium'
    }));
  }

  /**
   * Método de diagnóstico para probar voces
   */
  async testVoices(text: string = 'Hola mundo'): Promise<void> {
    const voices = speechSynthesis.getVoices().filter(voice => 
      voice.lang.startsWith('es') || voice.lang.startsWith('en')
    );
    
    console.log(`🧪 Probando ${voices.length} voces con texto: "${text}"`);
    
    for (const voice of voices) {
      try {
        console.log(`🎵 Probando: ${voice.name} (${voice.lang})`);
        await this.testSingleVoice(voice, text);
        await this.delay(1000); // Pausa entre pruebas
      } catch (error) {
        console.error(`❌ Error con voz ${voice.name}:`, error);
      }
    }
  }

  /**
   * Prueba una voz específica
   */
  private testSingleVoice(voice: SpeechSynthesisVoice, text: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = voice;
      utterance.rate = 0.8;
      utterance.pitch = 1.0;
      utterance.volume = 0.7; // Más bajo para las pruebas
      
      utterance.onend = () => resolve();
      utterance.onerror = (event) => reject(event);
      
      speechSynthesis.speak(utterance);
    });
  }
}
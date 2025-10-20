import { Injectable } from '@angular/core';

interface AudioCache {
  [key: string]: HTMLAudioElement;
}

interface VoiceQuality {
  name: string;
  score: number;
  voice: SpeechSynthesisVoice;
  priority: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProfessionalSpeechService {
  
  private audioCache: AudioCache = {};
  private bestVoices: { [language: string]: SpeechSynthesisVoice | null } = {};
  private isInitialized = false;

  // Mapeo fonético ultra-refinado para máxima claridad
  private phoneticMapsRefined = {
    es: {
      'A': 'ah',           // Sonido más natural
      'B': 'beh',          // Evita confusión
      'C': 'seh',          // Pronunciación clara
      'D': 'deh',          // Sonido suave
      'E': 'eh',           // Vocal pura
      'F': 'eh-feh',       // Doble sonido
      'G': 'heh',          // G suave español
      'H': 'ah-cheh',      // H muda clara
      'I': 'ee',           // Vocal alta
      'J': 'ho-tah',       // J española
      'K': 'kah',          // K dura
      'L': 'eh-leh',       // L líquida
      'M': 'eh-meh',       // M nasal
      'N': 'eh-neh',       // N dental
      'Ñ': 'eh-nyeh',      // Ñ única
      'O': 'oh',           // Vocal media
      'P': 'peh',          // P explosiva
      'Q': 'koo',          // Q con u
      'R': 'eh-rreh',      // R vibrante
      'S': 'eh-seh',       // S siseante
      'T': 'teh',          // T dental
      'U': 'oo',           // Vocal cerrada
      'V': 'beh',          // V = B en español
      'W': 'doh-bleh beh', // Doble v
      'X': 'eh-kees',      // X griega
      'Y': 'ee gree-eh-gah', // Y griega
      'Z': 'seh-tah'       // Z española
    },
    en: {
      'A': 'ay',           // Diptongo inglés
      'B': 'bee',          // Abeja
      'C': 'see',          // Ver
      'D': 'dee',          // Nota musical
      'E': 'eee',          // Vocal larga
      'F': 'eff',          // Sonido F
      'G': 'jee',          // G suave
      'H': 'aych',         // H aspirada
      'I': 'eye',          // Ojo
      'J': 'jay',          // Nombre
      'K': 'kay',          // Está bien
      'L': 'ell',          // L líquida
      'M': 'emm',          // M nasal
      'N': 'enn',          // N dental
      'O': 'oh',           // Exclamación
      'P': 'pee',          // Orina
      'Q': 'cue',          // Señal
      'R': 'arr',          // Pirata
      'S': 'ess',          // Curva
      'T': 'tee',          // Camiseta
      'U': 'you',          // Tú
      'V': 'vee',          // Victoria
      'W': 'double you',   // Doble u
      'X': 'ex',           // Ex
      'Y': 'why',          // Por qué
      'Z': 'zee'           // Abeja Z
    }
  };

  // Configuraciones profesionales por tipo de contenido
  private professionalConfigs = {
    letter: {
      es: { rate: 0.5, pitch: 1.3, volume: 1.0 },
      en: { rate: 0.6, pitch: 1.2, volume: 1.0 }
    },
    word: {
      es: { rate: 0.7, pitch: 1.1, volume: 1.0 },
      en: { rate: 0.8, pitch: 1.0, volume: 1.0 }
    },
    number: {
      es: { rate: 0.6, pitch: 1.2, volume: 1.0 },
      en: { rate: 0.7, pitch: 1.1, volume: 1.0 }
    }
  };

  constructor() {
    this.initializeProfessionalVoices();
  }

  /**
   * Inicialización avanzada del sistema de voces
   */
  private async initializeProfessionalVoices(): Promise<void> {
    if (!('speechSynthesis' in window)) {
      console.error('🔊 Speech Synthesis no disponible en este navegador');
      return;
    }

    // Esperar a que las voces se carguen completamente
    await this.waitForVoices();
    
    // Encontrar las mejores voces para cada idioma
    this.bestVoices['es'] = this.findBestVoice('es');
    this.bestVoices['en'] = this.findBestVoice('en');

    // Log del sistema seleccionado
    console.log('🎤 Sistema de Voz Profesional Inicializado');
    console.log('🇪🇸 Español:', this.bestVoices['es']?.name || 'No disponible');
    console.log('🇺🇸 Inglés:', this.bestVoices['en']?.name || 'No disponible');
    
    this.isInitialized = true;
  }

  /**
   * Espera a que las voces del sistema se carguen completamente
   */
  private waitForVoices(): Promise<void> {
    return new Promise((resolve) => {
      const checkVoices = () => {
        const voices = speechSynthesis.getVoices();
        if (voices.length > 0) {
          resolve();
        } else {
          setTimeout(checkVoices, 100);
        }
      };

      if (speechSynthesis.getVoices().length > 0) {
        resolve();
      } else {
        speechSynthesis.addEventListener('voiceschanged', checkVoices);
        setTimeout(checkVoices, 1000); // Timeout de seguridad
      }
    });
  }

  /**
   * Algoritmo avanzado para encontrar la mejor voz disponible
   */
  private findBestVoice(language: 'es' | 'en'): SpeechSynthesisVoice | null {
    const voices = speechSynthesis.getVoices();
    
    // Filtrar voces por idioma
    const languageVoices = voices.filter(voice => voice.lang.startsWith(language));
    
    if (languageVoices.length === 0) {
      console.warn(`⚠️ No hay voces disponibles para ${language}`);
      return null;
    }

    // Crear puntuación detallada para cada voz
    const scoredVoices: VoiceQuality[] = languageVoices.map(voice => {
      let score = 0;
      let priority = 0;

      // MÁXIMA PRIORIDAD: Voces específicas de alta calidad
      const premiumVoices = {
        es: [
          'Microsoft Sabina Desktop', 'Microsoft Helena Desktop',
          'Microsoft Laura Desktop', 'Microsoft Raul Desktop',
          'Google español', 'Apple Carmen', 'Apple Monica',
          'Esperanza', 'Jorge', 'Juan', 'Mónica', 'Paulina'
        ],
        en: [
          'Microsoft David Desktop', 'Microsoft Zira Desktop', 
          'Microsoft Mark Desktop', 'Google US English',
          'Apple Alex', 'Apple Samantha', 'Apple Victoria',
          'Siri Female', 'Natural', 'Enhanced'
        ]
      };

      // Puntuación por nombre específico de calidad
      const targetVoices = premiumVoices[language] || [];
      for (const targetVoice of targetVoices) {
        if (voice.name.includes(targetVoice)) {
          score += 1000;
          priority = 10;
          break;
        }
      }

      // Bonus por características de calidad
      if (voice.name.toLowerCase().includes('neural')) score += 500;
      if (voice.name.toLowerCase().includes('premium')) score += 400;
      if (voice.name.toLowerCase().includes('enhanced')) score += 300;
      if (voice.name.toLowerCase().includes('natural')) score += 200;
      
      // Bonus por marcas de calidad
      if (voice.name.includes('Microsoft')) score += 200;
      if (voice.name.includes('Google')) score += 180;
      if (voice.name.includes('Apple')) score += 160;
      
      // Bonus crítico por ser voz local (mejor calidad)
      if (voice.localService) score += 300;
      
      // Bonus por ser voz por defecto del sistema
      if (voice.default) score += 100;
      
      // Penalty por voces remotas de baja calidad
      if (!voice.localService && !voice.name.includes('Google') && !voice.name.includes('Microsoft')) {
        score -= 200;
      }

      return { name: voice.name, score, voice, priority };
    });

    // Ordenar por score descendente
    scoredVoices.sort((a, b) => {
      if (a.priority !== b.priority) return b.priority - a.priority;
      return b.score - a.score;
    });

    const bestVoice = scoredVoices[0];
    console.log(`🏆 Mejor voz ${language.toUpperCase()}: ${bestVoice.name} (Score: ${bestVoice.score}, Priority: ${bestVoice.priority})`);
    
    return bestVoice.voice;
  }

  /**
   * Pronunciar letra con máxima calidad y consistencia
   */
  async speakLetter(letter: string, language: 'es' | 'en' = 'es'): Promise<void> {
    await this.ensureInitialized();
    
    const phoneticText = (this.phoneticMapsRefined[language] as any)[letter.toUpperCase()] || letter;
    const config = this.professionalConfigs.letter[language];
    
    console.log(`🔤 Pronunciando letra: ${letter} → "${phoneticText}" (${language})`);
    
    return this.speakWithProfessionalQuality(phoneticText, language, config);
  }

  /**
   * Pronunciar palabra con configuración optimizada
   */
  async speakWord(text: string, language: 'es' | 'en' = 'es'): Promise<void> {
    await this.ensureInitialized();
    
    const config = this.professionalConfigs.word[language];
    
    console.log(`💬 Pronunciando palabra: "${text}" (${language})`);
    
    return this.speakWithProfessionalQuality(text, language, config);
  }

  /**
   * Pronunciar número con configuración específica
   */
  async speakNumber(number: string, language: 'es' | 'en' = 'es'): Promise<void> {
    await this.ensureInitialized();
    
    const config = this.professionalConfigs.number[language];
    
    console.log(`🔢 Pronunciando número: "${number}" (${language})`);
    
    return this.speakWithProfessionalQuality(number, language, config);
  }

  /**
   * Secuencia letra + palabra con pausa profesional
   */
  async speakLetterAndWord(letter: string, word: string, language: 'es' | 'en' = 'es'): Promise<void> {
    try {
      await this.speakLetter(letter, language);
      await this.delay(700); // Pausa más larga para claridad
      await this.speakWord(word, language);
    } catch (error) {
      console.error('❌ Error en secuencia letra-palabra:', error);
      throw error;
    }
  }

  /**
   * Motor de síntesis de voz con calidad profesional
   */
  private speakWithProfessionalQuality(text: string, language: 'es' | 'en', config: any): Promise<void> {
    return new Promise((resolve, reject) => {
      // Detener cualquier síntesis en curso
      speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      
      // Usar la mejor voz seleccionada
      const bestVoice = this.bestVoices[language];
      if (bestVoice) {
        utterance.voice = bestVoice;
      } else {
        console.warn(`⚠️ No hay voz optimizada para ${language}, usando por defecto`);
      }

      // Configuración de idioma específica
      utterance.lang = language === 'es' ? 'es-ES' : 'en-US';
      
      // Aplicar configuración profesional
      utterance.rate = config.rate;
      utterance.pitch = config.pitch;
      utterance.volume = config.volume;

      // Eventos de control
      utterance.onstart = () => {
        console.log(`🎤 Iniciando: "${text}" con ${bestVoice?.name || 'voz por defecto'}`);
      };

      utterance.onend = () => {
        console.log(`✅ Completado: "${text}"`);
        resolve();
      };

      utterance.onerror = (event) => {
        console.error(`❌ Error en síntesis: ${event.error} para "${text}"`);
        reject(new Error(`Speech synthesis error: ${event.error}`));
      };

      // Ejecutar síntesis
      speechSynthesis.speak(utterance);
    });
  }

  /**
   * Asegurar que el sistema esté inicializado
   */
  private async ensureInitialized(): Promise<void> {
    if (!this.isInitialized) {
      await this.initializeProfessionalVoices();
    }
  }

  /**
   * Detener cualquier reproducción
   */
  stop(): void {
    speechSynthesis.cancel();
    console.log('🛑 Síntesis de voz detenida');
  }

  /**
   * Pausa profesional
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Información detallada del sistema
   */
  getSystemInfo(): any {
    const voices = speechSynthesis.getVoices();
    return {
      isSupported: 'speechSynthesis' in window,
      totalVoices: voices.length,
      spanishVoices: voices.filter(v => v.lang.startsWith('es')).length,
      englishVoices: voices.filter(v => v.lang.startsWith('en')).length,
      bestSpanishVoice: this.bestVoices['es']?.name || 'No disponible',
      bestEnglishVoice: this.bestVoices['en']?.name || 'No disponible',
      isInitialized: this.isInitialized
    };
  }

  /**
   * Diagnóstico completo del sistema
   */
  async runDiagnostics(): Promise<void> {
    console.log('🔍 Ejecutando diagnóstico completo del sistema TTS...');
    
    const info = this.getSystemInfo();
    console.table(info);

    // Probar letras problemáticas
    const problematicLetters = ['V', 'B', 'G', 'H', 'Y'];
    
    for (const letter of problematicLetters) {
      try {
        console.log(`🧪 Probando letra problemática: ${letter}`);
        await this.speakLetter(letter, 'es');
        await this.delay(1000);
      } catch (error) {
        console.error(`❌ Error con letra ${letter}:`, error);
      }
    }
  }
}
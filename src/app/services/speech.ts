import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SpeechService {

  constructor() { }

  /**
   * Detiene cualquier síntesis de voz en curso
   */
  stop(): void {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
  }

  /**
   * Pronuncia una letra usando su pronunciación fonética correcta
   * @param letter Letra a pronunciar
   * @param language Idioma ('es' o 'en')
   * @param rate Velocidad de habla (0.1 a 10, default 0.7)
   * @param pitch Tono de voz (0 a 2, default 1.1)
   */
  speakLetter(letter: string, language: 'es' | 'en', rate: number = 0.7, pitch: number = 1.1): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!('speechSynthesis' in window)) {
        reject(new Error('Speech synthesis not supported'));
        return;
      }

      this.stop();

      const letterText = this.getLetterPhonetic(letter, language);
      const utterance = new SpeechSynthesisUtterance(letterText);
      utterance.lang = language === 'es' ? 'es-ES' : 'en-US';
      utterance.rate = rate;
      utterance.pitch = pitch;
      
      utterance.onend = () => resolve();
      utterance.onerror = (event) => reject(event);
      
      speechSynthesis.speak(utterance);
    });
  }

  /**
   * Pronuncia un texto/palabra
   * @param text Texto a pronunciar
   * @param language Idioma ('es' o 'en')
   * @param rate Velocidad de habla (0.1 a 10, default 0.8)
   * @param pitch Tono de voz (0 a 2, default 1.0)
   */
  speakText(text: string, language: 'es' | 'en', rate: number = 0.8, pitch: number = 1.0): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!('speechSynthesis' in window)) {
        reject(new Error('Speech synthesis not supported'));
        return;
      }

      this.stop();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'es' ? 'es-ES' : 'en-US';
      utterance.rate = rate;
      utterance.pitch = pitch;
      
      utterance.onend = () => resolve();
      utterance.onerror = (event) => reject(event);
      
      speechSynthesis.speak(utterance);
    });
  }

  /**
   * Pronuncia una letra seguida de una palabra con pausa entre ellas
   * @param letter Letra a pronunciar
   * @param word Palabra a pronunciar
   * @param language Idioma ('es' o 'en')
   * @param pauseMs Pausa en milisegundos entre letra y palabra (default 400)
   */
  async speakLetterAndWord(letter: string, word: string, language: 'es' | 'en', pauseMs: number = 400): Promise<void> {
    try {
      // Primero pronuncia la letra
      await this.speakLetter(letter, language);
      
      // Espera la pausa
      await this.delay(pauseMs);
      
      // Luego pronuncia la palabra
      await this.speakText(word, language);
    } catch (error) {
      console.error('Error en síntesis de voz:', error);
      throw error;
    }
  }

  /**
   * Obtiene la pronunciación fonética correcta de cada letra
   * Esto evita que el sintetizador lea "V Mayúscula", "Uve", "V Capital", etc.
   * @param letter Letra
   * @param language Idioma
   * @returns Texto fonético para pronunciar
   */
  private getLetterPhonetic(letter: string, language: 'es' | 'en'): string {
    const upperLetter = letter.toUpperCase();
    
    if (language === 'es') {
      // Pronunciación estandarizada en español
      const phoneticMap: { [key: string]: string } = {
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
      return phoneticMap[upperLetter] || letter;
    } else {
      // Pronunciación estandarizada en inglés
      const phoneticMap: { [key: string]: string } = {
        'A': 'ay',
        'B': 'bee',
        'C': 'see',
        'D': 'dee',
        'E': 'ee',
        'F': 'eff',
        'G': 'gee',
        'H': 'aych',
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
      return phoneticMap[upperLetter] || letter;
    }
  }

  /**
   * Función auxiliar para crear pausas
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Verifica si el navegador soporta síntesis de voz
   */
  isSupported(): boolean {
    return 'speechSynthesis' in window;
  }

  /**
   * Obtiene las voces disponibles en el dispositivo
   */
  getAvailableVoices(): SpeechSynthesisVoice[] {
    if (!this.isSupported()) {
      return [];
    }
    return speechSynthesis.getVoices();
  }
}

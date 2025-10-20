import { Component } from '@angular/core';
import { EnhancedSpeechService } from '../../services/enhanced-speech.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-voice-test',
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>🔊 Pruebas de Voz</ion-title>
        <ion-buttons slot="end">
          <ion-button fill="clear" (click)="toggleLanguage()">
            {{ language === 'es' ? '🇪🇸 ES' : '🇺🇸 EN' }}
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      
      <!-- Información del Sistema -->
      <ion-card>
        <ion-card-header>
          <ion-card-title>📊 Información del Sistema</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <p><strong>Soporte TTS:</strong> {{ isSupported ? '✅ Disponible' : '❌ No disponible' }}</p>
          <p><strong>Voces disponibles:</strong> {{ voiceCount }}</p>
          <p><strong>Mejor voz ({{ language }}):</strong> {{ bestVoiceName }}</p>
        </ion-card-content>
      </ion-card>

      <!-- Pruebas de Letras -->
      <ion-card>
        <ion-card-header>
          <ion-card-title>🔤 Prueba de Letras</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <div class="letter-grid">
            <ion-button 
              *ngFor="let letter of alphabet" 
              fill="outline" 
              size="small"
              (click)="testLetter(letter)"
              [disabled]="isPlaying">
              {{ letter }}
            </ion-button>
          </div>
          <ion-button 
            expand="block" 
            color="secondary" 
            (click)="testAllLetters()"
            [disabled]="isPlaying">
            🎵 Pronunciar Todo el Alfabeto
          </ion-button>
        </ion-card-content>
      </ion-card>

      <!-- Pruebas de Palabras -->
      <ion-card>
        <ion-card-header>
          <ion-card-title>💬 Prueba de Palabras</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-item>
            <ion-input 
              [(ngModel)]="customText" 
              placeholder="Escribe un texto para probar"
              [disabled]="isPlaying">
            </ion-input>
            <ion-button 
              slot="end" 
              fill="clear" 
              (click)="speakCustomText()"
              [disabled]="isPlaying">
              🔊
            </ion-button>
          </ion-item>
          
          <div class="word-tests">
            <ion-button 
              *ngFor="let word of testWords[language]" 
              fill="outline"
              (click)="speakWord(word)"
              [disabled]="isPlaying">
              {{ word }}
            </ion-button>
          </div>
        </ion-card-content>
      </ion-card>

      <!-- Pruebas de Secuencias -->
      <ion-card>
        <ion-card-header>
          <ion-card-title>🔄 Prueba de Secuencias</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <div class="sequence-tests">
            <ion-button 
              *ngFor="let seq of sequences[language]" 
              fill="solid"
              color="tertiary"
              (click)="testSequence(seq.letter, seq.word)"
              [disabled]="isPlaying">
              {{ seq.letter }} - {{ seq.word }}
            </ion-button>
          </div>
        </ion-card-content>
      </ion-card>

      <!-- Información de Voces -->
      <ion-card>
        <ion-card-header>
          <ion-card-title>📋 Voces Disponibles</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-button 
            fill="outline" 
            (click)="toggleVoiceDetails()">
            {{ showVoiceDetails ? 'Ocultar' : 'Mostrar' }} Detalles
          </ion-button>
          
          <div *ngIf="showVoiceDetails" class="voice-list">
            <div *ngFor="let voice of voiceInfo" class="voice-item">
              <h4>{{ voice.name }}</h4>
              <p>
                <ion-badge [color]="voice.isSpanish ? 'primary' : voice.isEnglish ? 'secondary' : 'medium'">
                  {{ voice.lang }}
                </ion-badge>
                <ion-badge [color]="voice.localService ? 'success' : 'warning'">
                  {{ voice.localService ? 'Local' : 'Remoto' }}
                </ion-badge>
                <ion-badge [color]="voice.quality === 'high' ? 'success' : 'medium'">
                  {{ voice.quality }}
                </ion-badge>
                <ion-badge *ngIf="voice.default" color="dark">Default</ion-badge>
              </p>
            </div>
          </div>
        </ion-card-content>
      </ion-card>

      <!-- Estado -->
      <ion-card *ngIf="isPlaying">
        <ion-card-content>
          <ion-progress-bar type="indeterminate"></ion-progress-bar>
          <p class="ion-text-center">🎤 Reproduciendo...</p>
          <ion-button 
            expand="block" 
            fill="clear" 
            color="danger" 
            (click)="stopSpeech()">
            ⏹️ Detener
          </ion-button>
        </ion-card-content>
      </ion-card>

    </ion-content>
  `,
  styles: [`
    .letter-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(50px, 1fr));
      gap: 8px;
      margin-bottom: 16px;
    }

    .word-tests, .sequence-tests {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 16px;
    }

    .voice-list {
      margin-top: 16px;
    }

    .voice-item {
      border-bottom: 1px solid var(--ion-color-light);
      padding: 12px 0;
      
      h4 {
        margin: 0 0 8px 0;
        color: var(--ion-color-primary);
      }
      
      p {
        margin: 0;
        display: flex;
        gap: 4px;
        flex-wrap: wrap;
      }
    }
  `],
  standalone: false
})
export class VoiceTestComponent {
  
  language: 'es' | 'en' = 'es';
  isSupported = false;
  voiceCount = 0;
  bestVoiceName = '';
  voiceInfo: any[] = [];
  showVoiceDetails = false;
  isPlaying = false;
  customText = '';

  alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  
  testWords = {
    es: ['Hola', 'Casa', 'Perro', 'Niño', 'Escuela', 'Familia'],
    en: ['Hello', 'House', 'Dog', 'Child', 'School', 'Family']
  };

  sequences = {
    es: [
      { letter: 'A', word: 'Avión' },
      { letter: 'B', word: 'Barco' },
      { letter: 'C', word: 'Casa' },
      { letter: 'V', word: 'Vaca' },
      { letter: 'Z', word: 'Zapato' }
    ],
    en: [
      { letter: 'A', word: 'Apple' },
      { letter: 'B', word: 'Ball' },
      { letter: 'C', word: 'Cat' },
      { letter: 'V', word: 'Violin' },
      { letter: 'Z', word: 'Zebra' }
    ]
  };

  constructor(
    private enhancedSpeechService: EnhancedSpeechService,
    private languageService: LanguageService
  ) {
    this.language = this.languageService.getCurrentLanguage();
    this.updateSystemInfo();
  }

  private updateSystemInfo() {
    this.isSupported = this.enhancedSpeechService.isSupported();
    this.voiceInfo = this.enhancedSpeechService.getVoiceInfo();
    this.voiceCount = this.voiceInfo.length;
    
    // Encontrar la mejor voz para el idioma actual
    const spanishVoices = this.voiceInfo.filter(v => v.isSpanish);
    const englishVoices = this.voiceInfo.filter(v => v.isEnglish);
    
    if (this.language === 'es' && spanishVoices.length > 0) {
      const bestSpanish = spanishVoices.find(v => v.localService && v.quality === 'high') || spanishVoices[0];
      this.bestVoiceName = bestSpanish.name;
    } else if (this.language === 'en' && englishVoices.length > 0) {
      const bestEnglish = englishVoices.find(v => v.localService && v.quality === 'high') || englishVoices[0];
      this.bestVoiceName = bestEnglish.name;
    } else {
      this.bestVoiceName = 'No disponible';
    }
  }

  toggleLanguage() {
    this.language = this.language === 'es' ? 'en' : 'es';
    this.languageService.setLanguage(this.language);
    this.updateSystemInfo();
  }

  async testLetter(letter: string) {
    if (this.isPlaying) return;
    
    this.isPlaying = true;
    try {
      console.log(`🧪 Probando letra: ${letter} en ${this.language}`);
      await this.enhancedSpeechService.speakLetter(letter, this.language, {
        quality: 'high',
        rate: 0.6,
        pitch: 1.2
      });
    } catch (error) {
      console.error('Error en prueba de letra:', error);
    } finally {
      this.isPlaying = false;
    }
  }

  async speakWord(word: string) {
    if (this.isPlaying) return;
    
    this.isPlaying = true;
    try {
      console.log(`🧪 Probando palabra: ${word} en ${this.language}`);
      await this.enhancedSpeechService.speakText(word, this.language, {
        quality: 'high',
        rate: 0.8,
        pitch: 1.0
      });
    } catch (error) {
      console.error('Error en prueba de palabra:', error);
    } finally {
      this.isPlaying = false;
    }
  }

  async testSequence(letter: string, word: string) {
    if (this.isPlaying) return;
    
    this.isPlaying = true;
    try {
      console.log(`🧪 Probando secuencia: ${letter} - ${word} en ${this.language}`);
      await this.enhancedSpeechService.speakLetterAndWord(letter, word, this.language, 600);
    } catch (error) {
      console.error('Error en prueba de secuencia:', error);
    } finally {
      this.isPlaying = false;
    }
  }

  async speakCustomText() {
    if (this.isPlaying || !this.customText.trim()) return;
    
    this.isPlaying = true;
    try {
      console.log(`🧪 Probando texto personalizado: "${this.customText}" en ${this.language}`);
      await this.enhancedSpeechService.speakText(this.customText, this.language);
    } catch (error) {
      console.error('Error en texto personalizado:', error);
    } finally {
      this.isPlaying = false;
    }
  }

  async testAllLetters() {
    if (this.isPlaying) return;
    
    this.isPlaying = true;
    try {
      console.log(`🧪 Probando todo el alfabeto en ${this.language}`);
      
      for (const letter of this.alphabet) {
        await this.enhancedSpeechService.speakLetter(letter, this.language, {
          quality: 'high',
          rate: 0.7,
          pitch: 1.1
        });
        
        // Pausa entre letras
        await new Promise(resolve => setTimeout(resolve, 400));
        
        // Permitir cancelación
        if (!this.isPlaying) break;
      }
    } catch (error) {
      console.error('Error en prueba completa:', error);
    } finally {
      this.isPlaying = false;
    }
  }

  stopSpeech() {
    this.enhancedSpeechService.stop();
    this.isPlaying = false;
    console.log('🛑 Reproducción detenida por el usuario');
  }

  toggleVoiceDetails() {
    this.showVoiceDetails = !this.showVoiceDetails;
  }
}
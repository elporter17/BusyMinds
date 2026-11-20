import { Injectable } from '@angular/core';

export type VoiceLanguage = 'es' | 'en';

/**
 * Motor de voz de Busy Minds.
 *
 * Reproduce audios pregenerados (scripts/generate-voice.mjs, OpenAI gpt-4o-mini-tts)
 * que vienen dentro de la app en assets/voice/<idioma>/. Funciona sin internet y suena
 * igual en todos los dispositivos, incluido el WebView de Android, que no trae
 * speechSynthesis. Si falta un audio, usa la voz del sistema cuando existe.
 */
@Injectable({ providedIn: 'root' })
export class VoiceService {
  private current: HTMLAudioElement | null = null;
  private playId = 0;
  private cache = new Map<string, HTMLAudioElement>();

  /** Clave de archivo; debe coincidir con slug() de scripts/generate-voice.mjs */
  static slug(text: string): string {
    return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/ñ/g, 'n').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  speakLetter(letter: string, lang: VoiceLanguage): Promise<void> {
    const key = letter.toUpperCase() === 'Ñ' ? 'enie' : VoiceService.slug(letter);
    return this.playSequence(lang, [{ key: `letter-${key}`, text: letter }]);
  }

  /** Sonido de la letra: sílabas en español («Mmm… ma, me, mi…»), phonics en inglés («/m/… /m/… moon»). */
  speakPhonics(letter: string, lang: VoiceLanguage): Promise<void> {
    const key = letter.toUpperCase() === 'Ñ' ? 'enie' : VoiceService.slug(letter);
    return this.playSequence(lang, [{ key: `phonics-${key}`, text: letter }]);
  }

  speakWord(word: string, lang: VoiceLanguage): Promise<void> {
    return this.playSequence(lang, [{ key: `word-${VoiceService.slug(word)}`, text: word }]);
  }

  speakNumber(n: number, word: string, lang: VoiceLanguage): Promise<void> {
    return this.playSequence(lang, [{ key: `number-${n}`, text: word }]);
  }

  /** «Be… Barco»: la letra, una pausa corta y la palabra. */
  speakLetterAndWord(letter: string, word: string, lang: VoiceLanguage, gapMs = 450): Promise<void> {
    const key = letter.toUpperCase() === 'Ñ' ? 'enie' : VoiceService.slug(letter);
    return this.playSequence(lang, [
      { key: `letter-${key}`, text: letter },
      { key: `word-${VoiceService.slug(word)}`, text: word }
    ], gapMs);
  }

  stop(): void {
    this.playId++;
    if (this.current) {
      this.current.pause();
      this.current.currentTime = 0;
      this.current = null;
    }
    if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
  }

  /** Carga por adelantado los audios de una lista (por ejemplo, las letras visibles). */
  preload(lang: VoiceLanguage, keys: string[]): void {
    for (const key of keys) this.audio(lang, key);
  }

  private async playSequence(lang: VoiceLanguage, items: { key: string; text: string }[], gapMs = 0): Promise<void> {
    this.stop();
    const id = this.playId;
    for (let i = 0; i < items.length; i++) {
      if (id !== this.playId) return;
      if (i > 0 && gapMs) await new Promise(r => setTimeout(r, gapMs));
      if (id !== this.playId) return;
      await this.playOne(lang, items[i].key, items[i].text, id);
    }
  }

  private audio(lang: VoiceLanguage, key: string): HTMLAudioElement {
    const src = `assets/voice/${lang}/${key}.mp3`;
    let a = this.cache.get(src);
    if (!a) {
      a = new Audio(src);
      a.preload = 'auto';
      this.cache.set(src, a);
    }
    return a;
  }

  private playOne(lang: VoiceLanguage, key: string, text: string, id: number): Promise<void> {
    const a = this.audio(lang, key);
    a.currentTime = 0;
    this.current = a;
    return new Promise<void>(resolve => {
      const done = () => { a.onended = null; a.onerror = null; resolve(); };
      a.onended = done;
      a.onerror = () => { done(); if (id === this.playId) this.fallback(text, lang); };
      a.play().catch(() => { done(); if (id === this.playId) this.fallback(text, lang); });
    });
  }

  private fallback(text: string, lang: VoiceLanguage): void {
    if (typeof speechSynthesis === 'undefined') return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'es' ? 'es-MX' : 'en-US';
    u.rate = 0.8;
    speechSynthesis.speak(u);
  }
}

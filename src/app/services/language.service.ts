import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'es' | 'en';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject: BehaviorSubject<Language>;
  public currentLanguage$: Observable<Language>;

  constructor() {
    // Obtener idioma guardado o usar español por defecto
    const savedLanguage = localStorage.getItem('appLanguage') as Language;
    this.currentLanguageSubject = new BehaviorSubject<Language>(savedLanguage || 'es');
    this.currentLanguage$ = this.currentLanguageSubject.asObservable();
  }

  getCurrentLanguage(): Language {
    return this.currentLanguageSubject.value;
  }

  setLanguage(lang: Language): void {
    this.currentLanguageSubject.next(lang);
    localStorage.setItem('appLanguage', lang);
  }

  toggleLanguage(): void {
    const newLang: Language = this.currentLanguageSubject.value === 'es' ? 'en' : 'es';
    this.setLanguage(newLang);
  }

  getLanguageLabel(): string {
    return this.currentLanguageSubject.value === 'es' ? '🇪🇸 Español' : '🇺🇸 English';
  }
}

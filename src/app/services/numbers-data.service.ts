import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Level = 1 | 2 | 3;

export interface NumberData {
  number: number;
  emoji: string;
  wordES: string;
  wordEN: string;
}

@Injectable({
  providedIn: 'root'
})
export class NumbersDataService {
  private levelSubject = new BehaviorSubject<Level>(1);
  public level$: Observable<Level> = this.levelSubject.asObservable();

  private currentLanguage: 'es' | 'en' = 'es';

  // Nivel 1: Números del 1 al 10
  private numbersLevel1: NumberData[] = [
    { number: 1, emoji: '1️⃣', wordES: 'Uno', wordEN: 'One' },
    { number: 2, emoji: '2️⃣', wordES: 'Dos', wordEN: 'Two' },
    { number: 3, emoji: '3️⃣', wordES: 'Tres', wordEN: 'Three' },
    { number: 4, emoji: '4️⃣', wordES: 'Cuatro', wordEN: 'Four' },
    { number: 5, emoji: '5️⃣', wordES: 'Cinco', wordEN: 'Five' },
    { number: 6, emoji: '6️⃣', wordES: 'Seis', wordEN: 'Six' },
    { number: 7, emoji: '7️⃣', wordES: 'Siete', wordEN: 'Seven' },
    { number: 8, emoji: '8️⃣', wordES: 'Ocho', wordEN: 'Eight' },
    { number: 9, emoji: '9️⃣', wordES: 'Nueve', wordEN: 'Nine' },
    { number: 10, emoji: '🔟', wordES: 'Diez', wordEN: 'Ten' }
  ];

  // Nivel 2: Números del 1 al 50
  private numbersLevel2: NumberData[] = [
    { number: 1, emoji: '1️⃣', wordES: 'Uno', wordEN: 'One' },
    { number: 2, emoji: '2️⃣', wordES: 'Dos', wordEN: 'Two' },
    { number: 3, emoji: '3️⃣', wordES: 'Tres', wordEN: 'Three' },
    { number: 4, emoji: '4️⃣', wordES: 'Cuatro', wordEN: 'Four' },
    { number: 5, emoji: '5️⃣', wordES: 'Cinco', wordEN: 'Five' },
    { number: 6, emoji: '6️⃣', wordES: 'Seis', wordEN: 'Six' },
    { number: 7, emoji: '7️⃣', wordES: 'Siete', wordEN: 'Seven' },
    { number: 8, emoji: '8️⃣', wordES: 'Ocho', wordEN: 'Eight' },
    { number: 9, emoji: '9️⃣', wordES: 'Nueve', wordEN: 'Nine' },
    { number: 10, emoji: '🔟', wordES: 'Diez', wordEN: 'Ten' },
    { number: 11, emoji: '1️⃣1️⃣', wordES: 'Once', wordEN: 'Eleven' },
    { number: 12, emoji: '1️⃣2️⃣', wordES: 'Doce', wordEN: 'Twelve' },
    { number: 13, emoji: '1️⃣3️⃣', wordES: 'Trece', wordEN: 'Thirteen' },
    { number: 14, emoji: '1️⃣4️⃣', wordES: 'Catorce', wordEN: 'Fourteen' },
    { number: 15, emoji: '1️⃣5️⃣', wordES: 'Quince', wordEN: 'Fifteen' },
    { number: 16, emoji: '1️⃣6️⃣', wordES: 'Dieciséis', wordEN: 'Sixteen' },
    { number: 17, emoji: '1️⃣7️⃣', wordES: 'Diecisiete', wordEN: 'Seventeen' },
    { number: 18, emoji: '1️⃣8️⃣', wordES: 'Dieciocho', wordEN: 'Eighteen' },
    { number: 19, emoji: '1️⃣9️⃣', wordES: 'Diecinueve', wordEN: 'Nineteen' },
    { number: 20, emoji: '2️⃣0️⃣', wordES: 'Veinte', wordEN: 'Twenty' },
    { number: 21, emoji: '2️⃣1️⃣', wordES: 'Veintiuno', wordEN: 'Twenty-one' },
    { number: 22, emoji: '2️⃣2️⃣', wordES: 'Veintidós', wordEN: 'Twenty-two' },
    { number: 23, emoji: '2️⃣3️⃣', wordES: 'Veintitrés', wordEN: 'Twenty-three' },
    { number: 24, emoji: '2️⃣4️⃣', wordES: 'Veinticuatro', wordEN: 'Twenty-four' },
    { number: 25, emoji: '2️⃣5️⃣', wordES: 'Veinticinco', wordEN: 'Twenty-five' },
    { number: 26, emoji: '2️⃣6️⃣', wordES: 'Veintiséis', wordEN: 'Twenty-six' },
    { number: 27, emoji: '2️⃣7️⃣', wordES: 'Veintisiete', wordEN: 'Twenty-seven' },
    { number: 28, emoji: '2️⃣8️⃣', wordES: 'Veintiocho', wordEN: 'Twenty-eight' },
    { number: 29, emoji: '2️⃣9️⃣', wordES: 'Veintinueve', wordEN: 'Twenty-nine' },
    { number: 30, emoji: '3️⃣0️⃣', wordES: 'Treinta', wordEN: 'Thirty' },
    { number: 31, emoji: '3️⃣1️⃣', wordES: 'Treinta y uno', wordEN: 'Thirty-one' },
    { number: 32, emoji: '3️⃣2️⃣', wordES: 'Treinta y dos', wordEN: 'Thirty-two' },
    { number: 33, emoji: '3️⃣3️⃣', wordES: 'Treinta y tres', wordEN: 'Thirty-three' },
    { number: 34, emoji: '3️⃣4️⃣', wordES: 'Treinta y cuatro', wordEN: 'Thirty-four' },
    { number: 35, emoji: '3️⃣5️⃣', wordES: 'Treinta y cinco', wordEN: 'Thirty-five' },
    { number: 36, emoji: '3️⃣6️⃣', wordES: 'Treinta y seis', wordEN: 'Thirty-six' },
    { number: 37, emoji: '3️⃣7️⃣', wordES: 'Treinta y siete', wordEN: 'Thirty-seven' },
    { number: 38, emoji: '3️⃣8️⃣', wordES: 'Treinta y ocho', wordEN: 'Thirty-eight' },
    { number: 39, emoji: '3️⃣9️⃣', wordES: 'Treinta y nueve', wordEN: 'Thirty-nine' },
    { number: 40, emoji: '4️⃣0️⃣', wordES: 'Cuarenta', wordEN: 'Forty' },
    { number: 41, emoji: '4️⃣1️⃣', wordES: 'Cuarenta y uno', wordEN: 'Forty-one' },
    { number: 42, emoji: '4️⃣2️⃣', wordES: 'Cuarenta y dos', wordEN: 'Forty-two' },
    { number: 43, emoji: '4️⃣3️⃣', wordES: 'Cuarenta y tres', wordEN: 'Forty-three' },
    { number: 44, emoji: '4️⃣4️⃣', wordES: 'Cuarenta y cuatro', wordEN: 'Forty-four' },
    { number: 45, emoji: '4️⃣5️⃣', wordES: 'Cuarenta y cinco', wordEN: 'Forty-five' },
    { number: 46, emoji: '4️⃣6️⃣', wordES: 'Cuarenta y seis', wordEN: 'Forty-six' },
    { number: 47, emoji: '4️⃣7️⃣', wordES: 'Cuarenta y siete', wordEN: 'Forty-seven' },
    { number: 48, emoji: '4️⃣8️⃣', wordES: 'Cuarenta y ocho', wordEN: 'Forty-eight' },
    { number: 49, emoji: '4️⃣9️⃣', wordES: 'Cuarenta y nueve', wordEN: 'Forty-nine' },
    { number: 50, emoji: '5️⃣0️⃣', wordES: 'Cincuenta', wordEN: 'Fifty' }
  ];

  // Nivel 3: Números del 1 al 100
  private numbersLevel3: NumberData[] = [];

  constructor() {
    // Generar números del 1 al 100 para nivel 3
    this.generateLevel3Numbers();
    
    // Cargar el nivel guardado
    const savedLevel = localStorage.getItem('numbersLevel');
    if (savedLevel && (savedLevel === '1' || savedLevel === '2' || savedLevel === '3')) {
      this.levelSubject.next(parseInt(savedLevel) as Level);
    }

    // Cargar idioma guardado
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage === 'en' || savedLanguage === 'es') {
      this.currentLanguage = savedLanguage;
    }
  }

  private generateLevel3Numbers() {
    const numberWords = {
      es: {
        ones: ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'],
        teens: ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'],
        twenties: ['veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'],
        tens: ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'],
        hundred: 'cien'
      },
      en: {
        ones: ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'],
        teens: ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'],
        twenties: ['twenty', 'twenty-one', 'twenty-two', 'twenty-three', 'twenty-four', 'twenty-five', 'twenty-six', 'twenty-seven', 'twenty-eight', 'twenty-nine'],
        tens: ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'],
        hundred: 'one hundred'
      }
    };

    for (let i = 1; i <= 100; i++) {
      let wordES = '';
      let wordEN = '';

      if (i < 10) {
        wordES = numberWords.es.ones[i];
        wordEN = numberWords.en.ones[i];
      } else if (i < 20) {
        wordES = numberWords.es.teens[i - 10];
        wordEN = numberWords.en.teens[i - 10];
      } else if (i < 30) {
        wordES = numberWords.es.twenties[i - 20];
        wordEN = numberWords.en.twenties[i - 20];
      } else if (i < 100) {
        const tens = Math.floor(i / 10);
        const ones = i % 10;
        wordES = numberWords.es.tens[tens] + (ones > 0 ? ' y ' + numberWords.es.ones[ones] : '');
        wordEN = numberWords.en.tens[tens] + (ones > 0 ? '-' + numberWords.en.ones[ones] : '');
      } else {
        wordES = numberWords.es.hundred;
        wordEN = numberWords.en.hundred;
      }

      // Capitalizar primera letra
      wordES = wordES.charAt(0).toUpperCase() + wordES.slice(1);
      wordEN = wordEN.charAt(0).toUpperCase() + wordEN.slice(1);

      this.numbersLevel3.push({
        number: i,
        emoji: this.getNumberEmoji(i),
        wordES,
        wordEN
      });
    }
  }

  private getNumberEmoji(num: number): string {
    // Para números del 1-10 usar emojis especiales
    const specialEmojis: { [key: number]: string } = {
      1: '1️⃣', 2: '2️⃣', 3: '3️⃣', 4: '4️⃣', 5: '5️⃣',
      6: '6️⃣', 7: '7️⃣', 8: '8️⃣', 9: '9️⃣', 10: '🔟'
    };

    if (specialEmojis[num]) {
      return specialEmojis[num];
    }

    // Para números mayores a 10, crear representación con emojis de dígitos
    const digitEmojis: { [key: string]: string } = {
      '0': '0️⃣', '1': '1️⃣', '2': '2️⃣', '3': '3️⃣', '4': '4️⃣',
      '5': '5️⃣', '6': '6️⃣', '7': '7️⃣', '8': '8️⃣', '9': '9️⃣'
    };

    return num.toString().split('').map(digit => digitEmojis[digit]).join('');
  }

  setLanguage(language: 'es' | 'en') {
    this.currentLanguage = language;
    localStorage.setItem('language', language);
  }

  getCurrentLanguage(): 'es' | 'en' {
    return this.currentLanguage;
  }

  getLevel(): Level {
    return this.levelSubject.value;
  }

  setLevel(level: Level): void {
    this.levelSubject.next(level);
    localStorage.setItem('numbersLevel', level.toString());
  }

  getNumbers(): NumberData[] {
    const level = this.getLevel();
    switch (level) {
      case 1: return this.numbersLevel1;
      case 2: return this.numbersLevel2;
      case 3: return this.numbersLevel3;
      default: return this.numbersLevel1;
    }
  }

  getWordForNumber(num: number): string {
    const numbers = this.getNumbers();
    const numberData = numbers.find(n => n.number === num);
    
    if (!numberData) return num.toString();
    
    return this.currentLanguage === 'es' ? numberData.wordES : numberData.wordEN;
  }

  getEmojiForNumber(num: number): string {
    const numbers = this.getNumbers();
    const numberData = numbers.find(n => n.number === num);
    return numberData?.emoji || num.toString();
  }
}

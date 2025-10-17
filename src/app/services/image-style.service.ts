import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ImageCacheService } from './image-cache.service';

export type ImageStyle = 'emoji' | 'real' | 'drawing';
export type Level = 1 | 2 | 3;

export interface WordData {
  word: string;
  emoji: string;
  real: string;
  drawing: string;
}

export interface LetterData {
  letter: string;
  level1: WordData;
  level2: WordData;
  level3: WordData;
}

@Injectable({
  providedIn: 'root'
})
export class ImageStyleService {
  private imageStyleSubject = new BehaviorSubject<ImageStyle>('emoji');
  public imageStyle$: Observable<ImageStyle> = this.imageStyleSubject.asObservable();

  private levelSubject = new BehaviorSubject<Level>(1);
  public level$: Observable<Level> = this.levelSubject.asObservable();

  private currentLanguage: 'es' | 'en' = 'es';

  // Base de datos ESPAÑOL - Palabras que empiezan con cada letra EN ESPAÑOL
  private letterDatabaseES: LetterData[] = [
    {
      letter: 'A',
      level1: { word: 'Avión', emoji: '✈️', real: '✈️', drawing: '✈️' },
      level2: { word: 'Árbol', emoji: '🌳', real: '🌳', drawing: '🌳' },
      level3: { word: 'Abeja', emoji: '🐝', real: '🐝', drawing: '🐝' }
    },
    {
      letter: 'B',
      level1: { word: 'Barco', emoji: '⛵', real: '⛵', drawing: '⛵' },
      level2: { word: 'Ballena', emoji: '🐋', real: '🐋', drawing: '🐋' },
      level3: { word: 'Bicicleta', emoji: '🚲', real: '🚲', drawing: '🚲' }
    },
    {
      letter: 'C',
      level1: { word: 'Casa', emoji: '🏠', real: '🏠', drawing: '🏠' },
      level2: { word: 'Caballo', emoji: '🐴', real: '🐴', drawing: '🐴' },
      level3: { word: 'Coche', emoji: '🚗', real: '🚗', drawing: '🚗' }
    },
    {
      letter: 'D',
      level1: { word: 'Dinosaurio', emoji: '🦕', real: '🦕', drawing: '🦕' },
      level2: { word: 'Delfín', emoji: '🐬', real: '🐬', drawing: '🐬' },
      level3: { word: 'Dragón', emoji: '🐉', real: '🐉', drawing: '🐉' }
    },
    {
      letter: 'E',
      level1: { word: 'Elefante', emoji: '🐘', real: '🐘', drawing: '🐘' },
      level2: { word: 'Estrella', emoji: '⭐', real: '⭐', drawing: '⭐' },
      level3: { word: 'Escalera', emoji: '🪜', real: '🪜', drawing: '🪜' }
    },
    {
      letter: 'F',
      level1: { word: 'Flor', emoji: '🌸', real: '🌸', drawing: '🌸' },
      level2: { word: 'Fresa', emoji: '🍓', real: '🍓', drawing: '🍓' },
      level3: { word: 'Fuego', emoji: '🔥', real: '🔥', drawing: '🔥' }
    },
    {
      letter: 'G',
      level1: { word: 'Gato', emoji: '🐱', real: '🐱', drawing: '🐱' },
      level2: { word: 'Guitarra', emoji: '🎸', real: '🎸', drawing: '🎸' },
      level3: { word: 'Girasol', emoji: '🌻', real: '🌻', drawing: '🌻' }
    },
    {
      letter: 'H',
      level1: { word: 'Helado', emoji: '🍦', real: '🍦', drawing: '🍦' },
      level2: { word: 'Hoja', emoji: '🍃', real: '🍃', drawing: '🍃' },
      level3: { word: 'Huevo', emoji: '🥚', real: '🥚', drawing: '🥚' }
    },
    {
      letter: 'I',
      level1: { word: 'Iguana', emoji: '🦎', real: '🦎', drawing: '🦎' },
      level2: { word: 'Isla', emoji: '🏝️', real: '🏝️', drawing: '🏝️' },
      level3: { word: 'Imán', emoji: '🧲', real: '🧲', drawing: '🧲' }
    },
    {
      letter: 'J',
      level1: { word: 'Jirafa', emoji: '🦒', real: '🦒', drawing: '🦒' },
      level2: { word: 'Jaguar', emoji: '🐆', real: '🐆', drawing: '🐆' },
      level3: { word: 'Joya', emoji: '💎', real: '💎', drawing: '💎' }
    },
    {
      letter: 'K',
      level1: { word: 'Koala', emoji: '🐨', real: '🐨', drawing: '🐨' },
      level2: { word: 'Kiwi', emoji: '🥝', real: '🥝', drawing: '🥝' },
      level3: { word: 'Karate', emoji: '🥋', real: '🥋', drawing: '🥋' }
    },
    {
      letter: 'L',
      level1: { word: 'León', emoji: '🦁', real: '🦁', drawing: '🦁' },
      level2: { word: 'Luna', emoji: '🌙', real: '🌙', drawing: '🌙' },
      level3: { word: 'Lámpara', emoji: '💡', real: '💡', drawing: '💡' }
    },
    {
      letter: 'M',
      level1: { word: 'Mariposa', emoji: '🦋', real: '🦋', drawing: '🦋' },
      level2: { word: 'Manzana', emoji: '🍎', real: '🍎', drawing: '🍎' },
      level3: { word: 'Moto', emoji: '🏍️', real: '🏍️', drawing: '🏍️' }
    },
    {
      letter: 'N',
      level1: { word: 'Naranja', emoji: '🍊', real: '🍊', drawing: '🍊' },
      level2: { word: 'Nido', emoji: '🪹', real: '🪹', drawing: '🪹' },
      level3: { word: 'Nave', emoji: '🚀', real: '🚀', drawing: '🚀' }
    },
    {
      letter: 'O',
      level1: { word: 'Oso', emoji: '🐻', real: '🐻', drawing: '🐻' },
      level2: { word: 'Oveja', emoji: '🐑', real: '🐑', drawing: '🐑' },
      level3: { word: 'Ojo', emoji: '👁️', real: '👁️', drawing: '👁️' }
    },
    {
      letter: 'P',
      level1: { word: 'Perro', emoji: '🐶', real: '🐶', drawing: '🐶' },
      level2: { word: 'Pájaro', emoji: '🐦', real: '🐦', drawing: '🐦' },
      level3: { word: 'Pelota', emoji: '⚽', real: '⚽', drawing: '⚽' }
    },
    {
      letter: 'Q',
      level1: { word: 'Queso', emoji: '🧀', real: '🧀', drawing: '🧀' },
      level2: { word: 'Quetzal', emoji: '🦜', real: '🦜', drawing: '🦜' },
      level3: { word: 'Quirófano', emoji: '🏥', real: '🏥', drawing: '🏥' }
    },
    {
      letter: 'R',
      level1: { word: 'Rosa', emoji: '🌹', real: '🌹', drawing: '🌹' },
      level2: { word: 'Reloj', emoji: '⏰', real: '⏰', drawing: '⏰' },
      level3: { word: 'Rana', emoji: '🐸', real: '🐸', drawing: '🐸' }
    },
    {
      letter: 'S',
      level1: { word: 'Sol', emoji: '☀️', real: '☀️', drawing: '☀️' },
      level2: { word: 'Sandía', emoji: '🍉', real: '🍉', drawing: '🍉' },
      level3: { word: 'Silla', emoji: '🪑', real: '🪑', drawing: '🪑' }
    },
    {
      letter: 'T',
      level1: { word: 'Tigre', emoji: '🐯', real: '🐯', drawing: '🐯' },
      level2: { word: 'Tren', emoji: '🚂', real: '🚂', drawing: '🚂' },
      level3: { word: 'Tortuga', emoji: '🐢', real: '🐢', drawing: '🐢' }
    },
    {
      letter: 'U',
      level1: { word: 'Uva', emoji: '🍇', real: '🍇', drawing: '🍇' },
      level2: { word: 'Unicornio', emoji: '🦄', real: '🦄', drawing: '🦄' },
      level3: { word: 'Uña', emoji: '💅', real: '💅', drawing: '💅' }
    },
    {
      letter: 'V',
      level1: { word: 'Vaca', emoji: '🐄', real: '🐄', drawing: '🐄' },
      level2: { word: 'Volcán', emoji: '🌋', real: '🌋', drawing: '🌋' },
      level3: { word: 'Violin', emoji: '🎻', real: '🎻', drawing: '🎻' }
    },
    {
      letter: 'W',
      level1: { word: 'Wafle', emoji: '🧇', real: '🧇', drawing: '🧇' },
      level2: { word: 'Wifi', emoji: '📶', real: '📶', drawing: '📶' },
      level3: { word: 'Web', emoji: '🌐', real: '🌐', drawing: '🌐' }
    },
    {
      letter: 'X',
      level1: { word: 'Xilófono', emoji: '🎹', real: '🎹', drawing: '🎹' },
      level2: { word: 'Xilófono', emoji: '🎼', real: '🎼', drawing: '🎼' },
      level3: { word: 'Xilófono', emoji: '🥁', real: '🥁', drawing: '🥁' }
    },
    {
      letter: 'Y',
      level1: { word: 'Yate', emoji: '🛥️', real: '🛥️', drawing: '🛥️' },
      level2: { word: 'Yoyo', emoji: '🪀', real: '🪀', drawing: '🪀' },
      level3: { word: 'Yoga', emoji: '🧘', real: '🧘', drawing: '🧘' }
    },
    {
      letter: 'Z',
      level1: { word: 'Zapato', emoji: '👞', real: '👞', drawing: '👞' },
      level2: { word: 'Zanahoria', emoji: '🥕', real: '🥕', drawing: '🥕' },
      level3: { word: 'Zorro', emoji: '🦊', real: '🦊', drawing: '🦊' }
    }
  ];

  // Base de datos INGLÉS - Palabras que empiezan con cada letra EN INGLÉS
  private letterDatabaseEN: LetterData[] = [
    {
      letter: 'A',
      level1: { word: 'Apple', emoji: '🍎', real: '🍎', drawing: '🍎' },
      level2: { word: 'Ant', emoji: '🐜', real: '🐜', drawing: '🐜' },
      level3: { word: 'Airplane', emoji: '✈️', real: '✈️', drawing: '✈️' }
    },
    {
      letter: 'B',
      level1: { word: 'Ball', emoji: '⚽', real: '⚽', drawing: '⚽' },
      level2: { word: 'Bee', emoji: '🐝', real: '🐝', drawing: '🐝' },
      level3: { word: 'Boat', emoji: '⛵', real: '⛵', drawing: '⛵' }
    },
    {
      letter: 'C',
      level1: { word: 'Cat', emoji: '🐱', real: '🐱', drawing: '🐱' },
      level2: { word: 'Car', emoji: '🚗', real: '🚗', drawing: '🚗' },
      level3: { word: 'Cloud', emoji: '☁️', real: '☁️', drawing: '☁️' }
    },
    {
      letter: 'D',
      level1: { word: 'Dog', emoji: '🐶', real: '🐶', drawing: '🐶' },
      level2: { word: 'Dolphin', emoji: '🐬', real: '🐬', drawing: '🐬' },
      level3: { word: 'Duck', emoji: '🦆', real: '🦆', drawing: '🦆' }
    },
    {
      letter: 'E',
      level1: { word: 'Elephant', emoji: '🐘', real: '🐘', drawing: '🐘' },
      level2: { word: 'Eagle', emoji: '🦅', real: '🦅', drawing: '🦅' },
      level3: { word: 'Egg', emoji: '🥚', real: '🥚', drawing: '🥚' }
    },
    {
      letter: 'F',
      level1: { word: 'Flower', emoji: '🌸', real: '🌸', drawing: '🌸' },
      level2: { word: 'Fox', emoji: '🦊', real: '🦊', drawing: '🦊' },
      level3: { word: 'Fire', emoji: '🔥', real: '🔥', drawing: '🔥' }
    },
    {
      letter: 'G',
      level1: { word: 'Giraffe', emoji: '🦒', real: '🦒', drawing: '🦒' },
      level2: { word: 'Guitar', emoji: '🎸', real: '🎸', drawing: '🎸' },
      level3: { word: 'Grapes', emoji: '🍇', real: '🍇', drawing: '🍇' }
    },
    {
      letter: 'H',
      level1: { word: 'House', emoji: '🏠', real: '🏠', drawing: '🏠' },
      level2: { word: 'Horse', emoji: '🐴', real: '🐴', drawing: '🐴' },
      level3: { word: 'Heart', emoji: '❤️', real: '❤️', drawing: '❤️' }
    },
    {
      letter: 'I',
      level1: { word: 'Ice cream', emoji: '🍦', real: '🍦', drawing: '🍦' },
      level2: { word: 'Island', emoji: '🏝️', real: '🏝️', drawing: '🏝️' },
      level3: { word: 'Iguana', emoji: '🦎', real: '🦎', drawing: '🦎' }
    },
    {
      letter: 'J',
      level1: { word: 'Jellyfish', emoji: '🪼', real: '🪼', drawing: '🪼' },
      level2: { word: 'Jaguar', emoji: '🐆', real: '🐆', drawing: '🐆' },
      level3: { word: 'Jewel', emoji: '💎', real: '💎', drawing: '💎' }
    },
    {
      letter: 'K',
      level1: { word: 'Koala', emoji: '🐨', real: '🐨', drawing: '🐨' },
      level2: { word: 'Kiwi', emoji: '🥝', real: '🥝', drawing: '🥝' },
      level3: { word: 'Key', emoji: '🔑', real: '🔑', drawing: '🔑' }
    },
    {
      letter: 'L',
      level1: { word: 'Lion', emoji: '🦁', real: '🦁', drawing: '🦁' },
      level2: { word: 'Leaf', emoji: '🍃', real: '🍃', drawing: '🍃' },
      level3: { word: 'Lamp', emoji: '💡', real: '💡', drawing: '💡' }
    },
    {
      letter: 'M',
      level1: { word: 'Moon', emoji: '🌙', real: '🌙', drawing: '🌙' },
      level2: { word: 'Monkey', emoji: '🐵', real: '🐵', drawing: '🐵' },
      level3: { word: 'Motorcycle', emoji: '🏍️', real: '🏍️', drawing: '🏍️' }
    },
    {
      letter: 'N',
      level1: { word: 'Nest', emoji: '🪹', real: '🪹', drawing: '🪹' },
      level2: { word: 'Night', emoji: '🌃', real: '🌃', drawing: '🌃' },
      level3: { word: 'Nose', emoji: '👃', real: '👃', drawing: '👃' }
    },
    {
      letter: 'O',
      level1: { word: 'Orange', emoji: '🍊', real: '🍊', drawing: '🍊' },
      level2: { word: 'Owl', emoji: '🦉', real: '🦉', drawing: '🦉' },
      level3: { word: 'Octopus', emoji: '🐙', real: '🐙', drawing: '🐙' }
    },
    {
      letter: 'P',
      level1: { word: 'Pig', emoji: '🐷', real: '🐷', drawing: '🐷' },
      level2: { word: 'Pizza', emoji: '🍕', real: '🍕', drawing: '🍕' },
      level3: { word: 'Parrot', emoji: '🦜', real: '🦜', drawing: '🦜' }
    },
    {
      letter: 'Q',
      level1: { word: 'Queen', emoji: '👸', real: '👸', drawing: '👸' },
      level2: { word: 'Quilt', emoji: '🛏️', real: '🛏️', drawing: '🛏️' },
      level3: { word: 'Question', emoji: '❓', real: '❓', drawing: '❓' }
    },
    {
      letter: 'R',
      level1: { word: 'Rose', emoji: '🌹', real: '🌹', drawing: '🌹' },
      level2: { word: 'Rainbow', emoji: '🌈', real: '🌈', drawing: '🌈' },
      level3: { word: 'Rocket', emoji: '🚀', real: '🚀', drawing: '🚀' }
    },
    {
      letter: 'S',
      level1: { word: 'Sun', emoji: '☀️', real: '☀️', drawing: '☀️' },
      level2: { word: 'Star', emoji: '⭐', real: '⭐', drawing: '⭐' },
      level3: { word: 'Snail', emoji: '🐌', real: '🐌', drawing: '🐌' }
    },
    {
      letter: 'T',
      level1: { word: 'Tree', emoji: '🌳', real: '🌳', drawing: '🌳' },
      level2: { word: 'Tiger', emoji: '🐯', real: '🐯', drawing: '🐯' },
      level3: { word: 'Turtle', emoji: '🐢', real: '🐢', drawing: '🐢' }
    },
    {
      letter: 'U',
      level1: { word: 'Umbrella', emoji: '☂️', real: '☂️', drawing: '☂️' },
      level2: { word: 'Unicorn', emoji: '🦄', real: '🦄', drawing: '🦄' },
      level3: { word: 'UFO', emoji: '🛸', real: '🛸', drawing: '🛸' }
    },
    {
      letter: 'V',
      level1: { word: 'Volcano', emoji: '🌋', real: '🌋', drawing: '🌋' },
      level2: { word: 'Violin', emoji: '🎻', real: '🎻', drawing: '🎻' },
      level3: { word: 'Van', emoji: '🚐', real: '🚐', drawing: '🚐' }
    },
    {
      letter: 'W',
      level1: { word: 'Whale', emoji: '🐋', real: '🐋', drawing: '🐋' },
      level2: { word: 'Wolf', emoji: '🐺', real: '🐺', drawing: '🐺' },
      level3: { word: 'Wave', emoji: '🌊', real: '🌊', drawing: '🌊' }
    },
    {
      letter: 'X',
      level1: { word: 'Xylophone', emoji: '🎹', real: '🎹', drawing: '🎹' },
      level2: { word: 'X-ray', emoji: '🩻', real: '🩻', drawing: '🩻' },
      level3: { word: 'Xbox', emoji: '🎮', real: '🎮', drawing: '🎮' }
    },
    {
      letter: 'Y',
      level1: { word: 'Yacht', emoji: '🛥️', real: '🛥️', drawing: '🛥️' },
      level2: { word: 'Yoyo', emoji: '🪀', real: '🪀', drawing: '🪀' },
      level3: { word: 'Yoga', emoji: '🧘', real: '🧘', drawing: '🧘' }
    },
    {
      letter: 'Z',
      level1: { word: 'Zebra', emoji: '🦓', real: '🦓', drawing: '🦓' },
      level2: { word: 'Zipper', emoji: '🤐', real: '🤐', drawing: '🤐' },
      level3: { word: 'Zoo', emoji: '🦁', real: '🦁', drawing: '🦁' }
    }
  ];

  constructor(private imageCacheService: ImageCacheService) {
     
    // Cargar preferencias guardadas
    const savedStyle = localStorage.getItem('imageStyle') as ImageStyle;
    if (savedStyle) {
      this.imageStyleSubject.next(savedStyle);
    }

    const savedLevel = localStorage.getItem('level') as string;
    if (savedLevel) {
      const level = parseInt(savedLevel) as Level;
      this.levelSubject.next(level);
    }

    // Inicializar el idioma en el servicio de caché de imágenes
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage === 'en' || savedLanguage === 'es') {
      this.currentLanguage = savedLanguage;
      this.imageCacheService.setLanguage(savedLanguage);
    } else {
      // Idioma por defecto
      this.imageCacheService.setLanguage(this.currentLanguage);
    }

    // Pre-cargar URLs de Pixabay para el idioma actual
    this.preloadPixabayImages();
  }

  private async preloadPixabayImages() {
    const database = this.getLetterDatabase();
    await this.imageCacheService.preloadPixabayUrls(database);
  }

  setImageStyle(style: ImageStyle): void {
     this.imageStyleSubject.next(style);
    localStorage.setItem('imageStyle', style);
  }

  getCurrentImageStyle(): ImageStyle {
    return this.imageStyleSubject.value;
  }

  setLevel(level: Level): void {
     this.levelSubject.next(level);
    localStorage.setItem('level', level.toString());
  }

  getCurrentLevel(): Level {
    return this.levelSubject.value;
  }

  setLanguage(language: 'es' | 'en'): void {
    console.log(`🌐 ImageStyleService: Cambiando idioma de ${this.currentLanguage} a ${language}`);
    
    if (this.currentLanguage === language) {
      console.log(`⚠️ El idioma ya es ${language}, no es necesario cambiar`);
      return;
    }
    
    this.currentLanguage = language;
    localStorage.setItem('language', language);
    
    // Sincronizar el idioma con el servicio de caché de imágenes
    this.imageCacheService.setLanguage(language);
    
    // Pre-cargar URLs de Pixabay para el nuevo idioma
    console.log(`🔄 Precargando URLs de Pixabay para idioma: ${language}`);
    this.preloadPixabayImages();
  }

  getCurrentLanguage(): 'es' | 'en' {
    const saved = localStorage.getItem('language');
    if (saved === 'en' || saved === 'es') {
      this.currentLanguage = saved;
    }
    return this.currentLanguage;
  }

  getAllLetters(): LetterData[] {
    // Devolver el abecedario según el idioma actual
    return this.getLetterDatabase();
  }

  getLetterDatabase(): LetterData[] {
    return this.currentLanguage === 'es' ? this.letterDatabaseES : this.letterDatabaseEN;
  }

  getWordForLetter(letter: string): string {
    const letterData = this.getAllLetters().find(l => l.letter === letter);
    if (!letterData) return '';

    const level = this.getCurrentLevel();
    switch (level) {
      case 1:
        return letterData.level1.word;
      case 2:
        return letterData.level2.word;
      case 3:
        return letterData.level3.word;
      default:
        return letterData.level1.word;
    }
  }

  getImageForWord(word: string): string {
    const style = this.getCurrentImageStyle();
    const level = this.getCurrentLevel();
    const letters = this.getAllLetters();

    for (const letterData of letters) {
      const levelKey = `level${level}` as 'level1' | 'level2' | 'level3';
      const wordData = letterData[levelKey];
      
      if (wordData.word === word) {
        return wordData[style];
      }
    }

    return '❓';
  }

  async getImageForWordAsync(word: string): Promise<string> {
    const style = this.getCurrentImageStyle();
    
    // Si es emoji o drawing, devolver el emoji directamente
    if (style === 'emoji' || style === 'drawing') {
      return this.getImageForWord(word);
    }

    // Si es 'real', buscar la letra y nivel correspondiente
    try {
      const level = this.getCurrentLevel();
      const letters = this.getAllLetters();

      for (const letterData of letters) {
        const levelKey = `level${level}` as 'level1' | 'level2' | 'level3';
        const wordData = letterData[levelKey];
        
        if (wordData.word === word) {
          // Intentar obtener la imagen en caché
          const cachedImage = await this.imageCacheService.getLocalImagePath(letterData.letter, level);
          if (cachedImage) {
             return cachedImage;
          }
          break;
        }
      }
    } catch (error) {
      console.error(`❌ Error obteniendo imagen cacheada para ${word}:`, error);
    }

    // Si no hay imagen en caché, devolver el emoji
    console.log(`⚠️ No se encontró imagen en caché para: ${word}, usando emoji`);
    return this.getImageForWord(word);
  }
}

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ImageCacheService } from './image-cache.service';

export type ImageStyle = 'emoji' | 'real' | 'drawing';
export type Level = 1 | 2 | 3;

export interface WordData {
  word: string;  // Solo una palabra por idioma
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

  // Base de datos de letras con 3 niveles y 3 tipos de imágenes
  // IMPORTANTE: Las palabras en español e inglés representan EL MISMO OBJETO
  private letterDatabase: LetterData[] = [
    {
      letter: 'A',
      level1: { wordES: 'Avión', wordEN: 'Airplane', emoji: '✈️', real: '✈️', drawing: '✈️' },
      level2: { wordES: 'Árbol', wordEN: 'Tree', emoji: '�', real: '�', drawing: '�' },
      level3: { wordES: 'Abeja', wordEN: 'Bee', emoji: '�', real: '�', drawing: '�' }
    },
    {
      letter: 'B',
      level1: { wordES: 'Barco', wordEN: 'Boat', emoji: '⛵', real: '⛵', drawing: '⛵' },
      level2: { wordES: 'Ballena', wordEN: 'Whale', emoji: '�', real: '�', drawing: '�' },
      level3: { wordES: 'Bicicleta', wordEN: 'Bicycle', emoji: '🚲', real: '🚲', drawing: '🚲' }
    },
    {
      letter: 'C',
      level1: { wordES: 'Casa', wordEN: 'House', emoji: '🏠', real: '🏠', drawing: '🏠' },
      level2: { wordES: 'Corazón', wordEN: 'Heart', emoji: '❤️', real: '❤️', drawing: '❤️' },
      level3: { wordES: 'Coche', wordEN: 'Car', emoji: '🚗', real: '🚗', drawing: '🚗' }
    },
    {
      letter: 'D',
      level1: { wordES: 'Dinosaurio', wordEN: 'Dinosaur', emoji: '🦕', real: '🦕', drawing: '🦕' },
      level2: { wordES: 'Delfín', wordEN: 'Dolphin', emoji: '🐬', real: '🐬', drawing: '🐬' },
      level3: { wordES: 'Pato', wordEN: 'Duck', emoji: '🦆', real: '🦆', drawing: '🦆' }
    },
    {
      letter: 'E',
      level1: { wordES: 'Elefante', wordEN: 'Elephant', emoji: '🐘', real: '🐘', drawing: '🐘' },
      level2: { wordES: 'Estrella', wordEN: 'Star', emoji: '⭐', real: '⭐', drawing: '⭐' },
      level3: { wordES: 'Águila', wordEN: 'Eagle', emoji: '🦅', real: '🦅', drawing: '🦅' }
    },
    {
      letter: 'F',
      level1: { wordES: 'Flor', wordEN: 'Flower', emoji: '🌸', real: '🌸', drawing: '🌸' },
      level2: { wordES: 'Fresa', wordEN: 'Strawberry', emoji: '🍓', real: '🍓', drawing: '🍓' },
      level3: { wordES: 'Fuego', wordEN: 'Fire', emoji: '🔥', real: '🔥', drawing: '🔥' }
    },
    {
      letter: 'G',
      level1: { wordES: 'Gato', wordEN: 'Cat', emoji: '🐱', real: '🐱', drawing: '🐱' },
      level2: { wordES: 'Guitarra', wordEN: 'Guitar', emoji: '🎸', real: '🎸', drawing: '🎸' },
      level3: { wordES: 'Girasol', wordEN: 'Sunflower', emoji: '🌻', real: '🌻', drawing: '🌻' }
    },
    {
      letter: 'H',
      level1: { wordES: 'Helado', wordEN: 'Ice cream', emoji: '🍦', real: '🍦', drawing: '🍦' },
      level2: { wordES: 'Helicóptero', wordEN: 'Helicopter', emoji: '🚁', real: '🚁', drawing: '🚁' },
      level3: { wordES: 'Huevo', wordEN: 'Egg', emoji: '🥚', real: '🥚', drawing: '🥚' }
    },
    {
      letter: 'I',
      level1: { wordES: 'Iglú', wordEN: 'Igloo', emoji: '⛺', real: '⛺', drawing: '⛺' },
      level2: { wordES: 'Isla', wordEN: 'Island', emoji: '🏝️', real: '🏝️', drawing: '🏝️' },
      level3: { wordES: 'Imán', wordEN: 'Magnet', emoji: '🧲', real: '🧲', drawing: '🧲' }
    },
    {
      letter: 'J',
      level1: { wordES: 'Jirafa', wordEN: 'Giraffe', emoji: '🦒', real: '🦒', drawing: '🦒' },
      level2: { wordES: 'Jugo', wordEN: 'Juice', emoji: '🧃', real: '🧃', drawing: '🧃' },
      level3: { wordES: 'Joya', wordEN: 'Jewel', emoji: '💎', real: '💎', drawing: '💎' }
    },
    {
      letter: 'K',
      level1: { wordES: 'Koala', wordEN: 'Koala', emoji: '🐨', real: '🐨', drawing: '🐨' },
      level2: { wordES: 'Kiwi', wordEN: 'Kiwi', emoji: '🥝', real: '🥝', drawing: '🥝' },
      level3: { wordES: 'Karate', wordEN: 'Karate', emoji: '🥋', real: '🥋', drawing: '🥋' }
    },
    {
      letter: 'L',
      level1: { wordES: 'León', wordEN: 'Lion', emoji: '🦁', real: '🦁', drawing: '🦁' },
      level2: { wordES: 'Luna', wordEN: 'Moon', emoji: '�', real: '�', drawing: '�' },
      level3: { wordES: 'Lámpara', wordEN: 'Lamp', emoji: '💡', real: '💡', drawing: '💡' }
    },
    {
      letter: 'M',
      level1: { wordES: 'Mariposa', wordEN: 'Butterfly', emoji: '🦋', real: '🦋', drawing: '🦋' },
      level2: { wordES: 'Manzana', wordEN: 'Apple', emoji: '🍎', real: '🍎', drawing: '🍎' },
      level3: { wordES: 'Moto', wordEN: 'Motorcycle', emoji: '🏍️', real: '🏍️', drawing: '🏍️' }
    },
    {
      letter: 'N',
      level1: { wordES: 'Naranja', wordEN: 'Orange', emoji: '🍊', real: '🍊', drawing: '🍊' },
      level2: { wordES: 'Nube', wordEN: 'Cloud', emoji: '☁️', real: '☁️', drawing: '☁️' },
      level3: { wordES: 'Nave', wordEN: 'Spaceship', emoji: '🚀', real: '🚀', drawing: '🚀' }
    },
    {
      letter: 'O',
      level1: { wordES: 'Oso', wordEN: 'Bear', emoji: '🐻', real: '🐻', drawing: '🐻' },
      level2: { wordES: 'Oveja', wordEN: 'Sheep', emoji: '🐑', real: '🐑', drawing: '🐑' },
      level3: { wordES: 'Ojo', wordEN: 'Eye', emoji: '👁️', real: '👁️', drawing: '👁️' }
    },
    {
      letter: 'P',
      level1: { wordES: 'Pizza', wordEN: 'Pizza', emoji: '🍕', real: '🍕', drawing: '🍕' },
      level2: { wordES: 'Pájaro', wordEN: 'Bird', emoji: '🐦', real: '🐦', drawing: '🐦' },
      level3: { wordES: 'Pelota', wordEN: 'Ball', emoji: '⚽', real: '⚽', drawing: '⚽' }
    },
    {
      letter: 'Q',
      level1: { wordES: 'Queso', wordEN: 'Cheese', emoji: '🧀', real: '🧀', drawing: '🧀' },
      level2: { wordES: 'Quesadilla', wordEN: 'Quesadilla', emoji: '🌮', real: '🌮', drawing: '🌮' },
      level3: { wordES: 'Quetzal', wordEN: 'Quetzal', emoji: '�', real: '�', drawing: '�' }
    },
    {
      letter: 'R',
      level1: { wordES: 'Robot', wordEN: 'Robot', emoji: '🤖', real: '🤖', drawing: '🤖' },
      level2: { wordES: 'Rosa', wordEN: 'Rose', emoji: '🌹', real: '🌹', drawing: '🌹' },
      level3: { wordES: 'Rana', wordEN: 'Frog', emoji: '🐸', real: '🐸', drawing: '🐸' }
    },
    {
      letter: 'S',
      level1: { wordES: 'Sol', wordEN: 'Sun', emoji: '☀️', real: '☀️', drawing: '☀️' },
      level2: { wordES: 'Serpiente', wordEN: 'Snake', emoji: '🐍', real: '🐍', drawing: '🐍' },
      level3: { wordES: 'Silla', wordEN: 'Chair', emoji: '🪑', real: '🪑', drawing: '🪑' }
    },
    {
      letter: 'T',
      level1: { wordES: 'Tigre', wordEN: 'Tiger', emoji: '🐯', real: '🐯', drawing: '🐯' },
      level2: { wordES: 'Tren', wordEN: 'Train', emoji: '🚂', real: '🚂', drawing: '🚂' },
      level3: { wordES: 'Tortuga', wordEN: 'Turtle', emoji: '🐢', real: '🐢', drawing: '🐢' }
    },
    {
      letter: 'U',
      level1: { wordES: 'Uva', wordEN: 'Grape', emoji: '🍇', real: '🍇', drawing: '🍇' },
      level2: { wordES: 'Unicornio', wordEN: 'Unicorn', emoji: '🦄', real: '🦄', drawing: '🦄' },
      level3: { wordES: 'Universo', wordEN: 'Universe', emoji: '🌌', real: '🌌', drawing: '🌌' }
    },
    {
      letter: 'V',
      level1: { wordES: 'Vaca', wordEN: 'Cow', emoji: '🐮', real: '🐮', drawing: '🐮' },
      level2: { wordES: 'Violín', wordEN: 'Violin', emoji: '🎻', real: '🎻', drawing: '🎻' },
      level3: { wordES: 'Vela', wordEN: 'Candle', emoji: '🕯️', real: '🕯️', drawing: '🕯️' }
    },
    {
      letter: 'W',
      level1: { wordES: 'Waffle', wordEN: 'Waffle', emoji: '🧇', real: '🧇', drawing: '🧇' },
      level2: { wordES: 'Wifi', wordEN: 'WiFi', emoji: '📶', real: '📶', drawing: '📶' },
      level3: { wordES: 'Sandía', wordEN: 'Watermelon', emoji: '🍉', real: '🍉', drawing: '🍉' }
    },
    {
      letter: 'X',
      level1: { wordES: 'Xilófono', wordEN: 'Xylophone', emoji: '🎹', real: '🎹', drawing: '🎹' },
      level2: { wordES: 'Rayos X', wordEN: 'X-Ray', emoji: '🩻', real: '🩻', drawing: '🩻' },
      level3: { wordES: 'Xenón', wordEN: 'Xenon', emoji: '⚗️', real: '⚗️', drawing: '⚗️' }
    },
    {
      letter: 'Y',
      level1: { wordES: 'Yate', wordEN: 'Yacht', emoji: '🛥️', real: '🛥️', drawing: '🛥️' },
      level2: { wordES: 'Yoyo', wordEN: 'Yoyo', emoji: '🪀', real: '🪀', drawing: '🪀' },
      level3: { wordES: 'Yoga', wordEN: 'Yoga', emoji: '🧘', real: '🧘', drawing: '🧘' }
    },
    {
      letter: 'Z',
      level1: { wordES: 'Cebra', wordEN: 'Zebra', emoji: '🦓', real: '🦓', drawing: '🦓' },
      level2: { wordES: 'Zanahoria', wordEN: 'Carrot', emoji: '🥕', real: '🥕', drawing: '🥕' },
      level3: { wordES: 'Zorro', wordEN: 'Fox', emoji: '🦊', real: '🦊', drawing: '🦊' }
    }
  ];

  constructor(private imageCacheService: ImageCacheService) {
    console.log('🎨 ImageStyleService inicializado con ImageCacheService');
    
    // Cargar preferencias guardadas
    const savedStyle = localStorage.getItem('imageStyle') as ImageStyle;
    if (savedStyle) {
      this.imageStyleSubject.next(savedStyle);
    }

    const savedLevel = localStorage.getItem('level') as string;
    if (savedLevel) {
      this.levelSubject.next(parseInt(savedLevel) as Level);
    }

    // Escuchar cambios desde settings
    window.addEventListener('imageStyleChanged', (event: any) => {
      this.setImageStyle(event.detail);
    });

    window.addEventListener('levelChanged', (event: any) => {
      this.setLevel(event.detail);
    });
  }

  getImageStyle(): ImageStyle {
    return this.imageStyleSubject.value;
  }

  setImageStyle(style: ImageStyle): void {
    this.imageStyleSubject.next(style);
    localStorage.setItem('imageStyle', style);
  }

  getLevel(): Level {
    return this.levelSubject.value;
  }

  setLevel(level: Level): void {
    this.levelSubject.next(level);
    localStorage.setItem('level', level.toString());
  }

  getLetterData(letter: string): LetterData | undefined {
    return this.letterDatabase.find(l => l.letter === letter);
  }

  getAllLetters(): LetterData[] {
    return this.letterDatabase;
  }

  getWordForLetter(letter: string, level: Level): WordData | undefined {
    const letterData = this.getLetterData(letter);
    if (!letterData) return undefined;

    switch (level) {
      case 1: return letterData.level1;
      case 2: return letterData.level2;
      case 3: return letterData.level3;
      default: return letterData.level1;
    }
  }

  getImageForWord(wordData: WordData, style: ImageStyle): string {
    switch (style) {
      case 'emoji': return wordData.emoji;
      case 'real': return wordData.real;
      case 'drawing': return wordData.drawing;
      default: return wordData.emoji;
    }
  }

  async getImageForWordAsync(letter: string, level: Level, style: ImageStyle): Promise<string> {
    const wordData = this.getWordForLetter(letter, level);
    if (!wordData) {
      console.log(`⚠️ No wordData para ${letter} nivel ${level}`);
      return '';
    }

    // Si es emoji o drawing, retornar directamente
    if (style === 'emoji') return wordData.emoji;
    if (style === 'drawing') return wordData.drawing;

    // Si es real y tenemos el servicio de caché, intentar cargar imagen local
    if (style === 'real' && this.imageCacheService) {
      console.log(`🔍 Buscando imagen para ${letter} nivel ${level}`);
      
      const localPath = await this.imageCacheService.getLocalImagePath(letter, level);
      if (localPath) {
        console.log(`✅ Imagen local encontrada para ${letter}: ${localPath.substring(0, 50)}`);
        return localPath;
      }
      
      // Si no hay imagen local, intentar obtener la URL remota
      const remoteUrl = this.imageCacheService.getImageUrl(letter, level);
      if (remoteUrl) {
        console.log(`🌐 URL remota para ${letter}: ${remoteUrl}`);
        return remoteUrl;
      }
      
      console.log(`⚠️ No hay imagen para ${letter}, usando emoji`);
      // Si no hay URL remota, retornar emoji como último fallback
      return wordData.emoji;
    }

    console.log(`⚠️ imageCacheService no disponible, usando emoji para ${letter}`);
    return wordData.emoji;
  }
}

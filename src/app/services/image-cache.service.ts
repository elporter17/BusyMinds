import { Injectable } from '@angular/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Preferences } from '@capacitor/preferences';
import { BehaviorSubject } from 'rxjs';
import { PixabayService } from './pixabay.service';

export interface ImageDownloadStatus {
  letter: string;
  level: number;
  downloaded: boolean;
  progress: number;
  localPath?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ImageCacheService {
  private downloadStatusSubject = new BehaviorSubject<Map<string, ImageDownloadStatus>>(new Map());
  public downloadStatus$ = this.downloadStatusSubject.asObservable();

  private isDownloading = false;
  private downloadProgressSubject = new BehaviorSubject<number>(0);
  public downloadProgress$ = this.downloadProgressSubject.asObservable();
  
  private currentLanguage: 'es' | 'en' = 'es';
  
  private pixabayUrlCache: { 
    [language: string]: { 
      [key: string]: { 
        [level: number]: string 
      } 
    } 
  } = {
    'es': {},
    'en': {}
  };

  constructor(private pixabayService: PixabayService) {
    this.initializeCache();
  }

  /**
   * Inicializar el caché cargando datos persistentes
   */
  private async initializeCache(): Promise<void> {
    await this.loadDownloadStatus();
    await this.loadPixabayUrlCache();
    await this.verifyDownloadedImages();
  }

  public setLanguage(lang: 'es' | 'en') {
    console.log(`🌐 ImageCacheService: Cambiando idioma de ${this.currentLanguage} a ${lang}`);
    this.currentLanguage = lang;
  }

  public getCurrentLanguage(): 'es' | 'en' {
    return this.currentLanguage;
  }

  private getImageUrls(): { [key: string]: { [level: number]: string } } {
    const langCache = this.pixabayUrlCache[this.currentLanguage];
    if (langCache && Object.keys(langCache).length > 0) {
      return langCache;
    }
    return {};
  }

  /**
   * Verificar que las imágenes descargadas todavía existan en el sistema de archivos
   */
  private async verifyDownloadedImages(): Promise<void> {
    const statusMap = this.downloadStatusSubject.value;
    let hasChanges = false;

    for (const [key, status] of statusMap.entries()) {
      if (status.downloaded) {
        // Extraer el idioma de la clave o usar el idioma actual
        const keyParts = key.split('_');
        const lang = keyParts.length === 3 ? keyParts[2] : this.currentLanguage;
        const fileName = `${status.letter}_${status.level}_${lang}.jpg`;
        try {
          // Intentar leer el archivo para verificar que existe
          await Filesystem.readFile({
            path: `images/${fileName}`,
            directory: Directory.Data
          });
          // El archivo existe, todo bien
        } catch (error) {
          // El archivo no existe, marcar como no descargado
          console.warn(`⚠️ Imagen perdida: ${fileName}, marcando como no descargada`);
          status.downloaded = false;
          status.localPath = undefined;
          hasChanges = true;
        }
      }
    }

    if (hasChanges) {
      this.downloadStatusSubject.next(new Map(statusMap));
      await this.saveDownloadStatus();
    }
  }

  private async loadPixabayUrlCache(): Promise<void> {
    try {
      const { value } = await Preferences.get({ key: 'pixabayUrlCache' });
      if (value) {
        this.pixabayUrlCache = JSON.parse(value);
        console.log(`📦 Caché de URLs de Pixabay cargado`);
      }
    } catch (error) {
      console.error('Error cargando caché de URLs:', error);
      this.pixabayUrlCache = { 'es': {}, 'en': {} };
    }
  }

  private async savePixabayUrlCache(): Promise<void> {
    try {
      await Preferences.set({ 
        key: 'pixabayUrlCache', 
        value: JSON.stringify(this.pixabayUrlCache) 
      });
    } catch (error) {
      console.error('Error guardando caché de URLs:', error);
    }
  }

  private async loadDownloadStatus() {
    try {
      const { value } = await Preferences.get({ key: 'imageDownloadStatus' });
      if (value) {
        const statusArray = JSON.parse(value);
        const statusMap = new Map<string, ImageDownloadStatus>();
        statusArray.forEach((status: ImageDownloadStatus) => {
          statusMap.set(`${status.letter}_${status.level}`, status);
        });
        this.downloadStatusSubject.next(statusMap);
        console.log(`📦 Estado de descarga cargado: ${statusMap.size} imágenes registradas`);
      }
    } catch (error) {
      console.error('Error cargando estado de descarga:', error);
    }
  }

  private async saveDownloadStatus() {
    const statusMap = this.downloadStatusSubject.value;
    const statusArray = Array.from(statusMap.values());
    try {
      await Preferences.set({ 
        key: 'imageDownloadStatus', 
        value: JSON.stringify(statusArray) 
      });
    } catch (error) {
      console.error('Error guardando estado de descarga:', error);
    }
  }

  async fetchPixabayUrlForWord(word: string, letter: string, level: number): Promise<string | null> {
    try {
      if (!this.pixabayUrlCache[this.currentLanguage]) {
        this.pixabayUrlCache[this.currentLanguage] = {};
      }

      // Esperar a que el caché de Pixabay esté cargado
      const cached = await this.pixabayService.getCachedImage(word, this.currentLanguage, level);
      if (cached) {
        if (!this.pixabayUrlCache[this.currentLanguage][letter]) {
          this.pixabayUrlCache[this.currentLanguage][letter] = {};
        }
        this.pixabayUrlCache[this.currentLanguage][letter][level] = cached;
        await this.savePixabayUrlCache();
        return cached;
      }

      const url = await this.pixabayService.searchImage(word, this.currentLanguage).toPromise();
      
      if (url) {
        if (!this.pixabayUrlCache[this.currentLanguage][letter]) {
          this.pixabayUrlCache[this.currentLanguage][letter] = {};
        }
        this.pixabayUrlCache[this.currentLanguage][letter][level] = url;
        await this.savePixabayUrlCache();
        return url;
      } else {
        return null;
      }
    } catch (error) {
      console.error(`Error obteniendo URL de Pixabay para ${word}:`, error);
      return null;
    }
  }

  async preloadPixabayUrls(letterDatabase: any[]): Promise<void> {
    let loaded = 0;
    let errors = 0;
    const total = letterDatabase.length * 3;

    console.log(`🔍 Iniciando búsqueda de ${total} URLs en Pixabay (idioma: ${this.currentLanguage})...`);
    console.log(`📚 Letras a procesar: ${letterDatabase.length}`);

    for (const letterData of letterDatabase) {
      const letter = letterData.letter;
      
      for (let level = 1; level <= 3; level++) {
        const levelKey = `level${level}` as 'level1' | 'level2' | 'level3';
        const word = letterData[levelKey]?.word;
        
        if (word) {
          try {
             const url = await this.fetchPixabayUrlForWord(word, letter, level);
            if (url) {
              loaded++;
             } else {
              errors++;
             }
          } catch (error) {
            errors++;
           }
          
          await this.delay(500);
        } else {
         }
      }
    }

    console.log(`📊 Búsqueda completada: ${loaded} URLs encontradas, ${errors} errores`);
    console.log(`📦 Cache actual:`, this.pixabayUrlCache[this.currentLanguage]);
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Buscar URLs de Pixabay y descargar todas las imágenes en AMBOS idiomas
   * @param letterDatabaseES Base de datos de letras en español
   * @param letterDatabaseEN Base de datos de letras en inglés
   */
  async searchAndDownloadAllImages(letterDatabaseES: any[], letterDatabaseEN: any[]): Promise<void> {
    if (this.isDownloading) {
      return;
    }

    try {
      this.isDownloading = true;
      this.downloadProgressSubject.next(0);

      const currentLang = this.currentLanguage; // Guardar idioma actual

      console.log('🔍 Paso 1: Buscando URLs en Pixabay para ESPAÑOL...');
      this.currentLanguage = 'es';
      await this.preloadPixabayUrls(letterDatabaseES);
      
      console.log('🔍 Paso 2: Buscando URLs en Pixabay para INGLÉS...');
      this.currentLanguage = 'en';
      await this.preloadPixabayUrls(letterDatabaseEN);
      
      console.log('📥 Paso 3: Descargando imágenes en ESPAÑOL...');
      this.currentLanguage = 'es';
      await this.downloadAllImagesInternal();

      console.log('📥 Paso 4: Descargando imágenes en INGLÉS...');
      this.currentLanguage = 'en';
      await this.downloadAllImagesInternal();

      // Restaurar idioma original
      this.currentLanguage = currentLang;
      
      console.log(`✅ Descarga completa en ambos idiomas. Total: ${this.getDownloadedImagesCount()} imágenes`);
    } finally {
      this.isDownloading = false;
      this.downloadProgressSubject.next(100);
    }
  }

  async downloadAllImages(): Promise<void> {
    if (this.isDownloading) {
      return;
    }

    this.isDownloading = true;
    this.downloadProgressSubject.next(0);
    
    // Verificar si hay URLs en caché
    const letters = Object.keys(this.getImageUrls());
    
    // Si no hay URLs, no podemos descargar
    if (letters.length === 0) {
      console.warn('⚠️ No hay URLs de Pixabay cargadas. Primero debes buscar en Pixabay.');
      this.isDownloading = false;
      throw new Error('No hay URLs de Pixabay cargadas. Primero debes buscar en Pixabay.');
    }

    try {
      await this.downloadAllImagesInternal();
    } finally {
      this.isDownloading = false;
      this.downloadProgressSubject.next(100);
    }
  }

  /**
   * Método interno para descargar todas las imágenes
   * No valida si hay URLs, asume que ya fueron cargadas
   */
  private async downloadAllImagesInternal(): Promise<void> {
    const letters = Object.keys(this.getImageUrls());
    const totalImages = letters.length * 3;
    let downloadedCount = 0;
    let successCount = 0;
    let errorCount = 0;

    try {
      // Crear directorio de imágenes
      try {
        await Filesystem.mkdir({
          path: 'images',
          directory: Directory.Data,
          recursive: true
        });
      } catch (error) {
        // El directorio ya existe, está bien
      }

      console.log(`📥 Iniciando descarga de ${totalImages} imágenes...`);

      for (const letter of letters) {
        for (let level = 1; level <= 3; level++) {
          try {
            await this.downloadImage(letter, level);
            downloadedCount++;
            successCount++;
            const progress = (downloadedCount / totalImages) * 100;
            this.downloadProgressSubject.next(progress);
            console.log(`✅ Descargada: ${letter}_${level} (${downloadedCount}/${totalImages})`);
          } catch (error) {
            downloadedCount++;
            errorCount++;
            const progress = (downloadedCount / totalImages) * 100;
            this.downloadProgressSubject.next(progress);
            console.error(`❌ Error descargando ${letter}_${level}:`, error);
          }
        }
      }

      console.log(`✅ Descarga completada: ${successCount} exitosas, ${errorCount} errores`);
    } catch (error) {
      console.error('❌ Error general en descarga de imágenes:', error);
      throw error;
    }
  }

  private async downloadImage(letter: string, level: number): Promise<void> {
    const key = `${letter}_${level}_${this.currentLanguage}`;
    const url = this.getImageUrls()[letter]?.[level];

    if (!url) {
      return;
    }

    const statusMap = this.downloadStatusSubject.value;
    const existingStatus = statusMap.get(key);
    if (existingStatus?.downloaded) {
      return;
    }

    try {
      const response = await fetch(url);
      const blob = await response.blob();
      
      const base64Data = await this.blobToBase64(blob);
      
      // Incluir idioma en el nombre del archivo
      const fileName = `${letter}_${level}_${this.currentLanguage}.jpg`;
      const result = await Filesystem.writeFile({
        path: `images/${fileName}`,
        data: base64Data,
        directory: Directory.Data
      });

      const newStatus: ImageDownloadStatus = {
        letter,
        level,
        downloaded: true,
        progress: 100,
        localPath: result.uri
      };

      statusMap.set(key, newStatus);
      this.downloadStatusSubject.next(new Map(statusMap));
      await this.saveDownloadStatus();

    } catch (error) {
      throw error;
    }
  }

  private blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const base64Data = base64String.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async getLocalImagePath(letter: string, level: number): Promise<string | null> {
    const key = `${letter}_${level}_${this.currentLanguage}`;
    const statusMap = this.downloadStatusSubject.value;
    const status = statusMap.get(key);

    if (status?.downloaded && status.localPath) {
      try {
        // Incluir idioma en el nombre del archivo
        const fileName = `${letter}_${level}_${this.currentLanguage}.jpg`;
        const result = await Filesystem.readFile({
          path: `images/${fileName}`,
          directory: Directory.Data
        });
        
        return `data:image/jpeg;base64,${result.data}`;
      } catch (error) {
        return null;
      }
    }

    return null;
  }

  getImageUrl(letter: string, level: number): string {
    return this.getImageUrls()[letter]?.[level] || '';
  }

  isImageDownloaded(letter: string, level: number): boolean {
    const key = `${letter}_${level}_${this.currentLanguage}`;
    const statusMap = this.downloadStatusSubject.value;
    return statusMap.get(key)?.downloaded || false;
  }

  getDownloadedImagesCount(): number {
    const statusMap = this.downloadStatusSubject.value;
    let count = 0;
    for (const status of statusMap.values()) {
      if (status.downloaded) {
        count++;
      }
    }
    return count;
  }

  getTotalImagesCount(): number {
    // Total = 26 letras × 3 niveles × 2 idiomas = 156 imágenes
    return 26 * 3 * 2;
  }

  getTotalImagesCountForLanguage(): number {
    // Por idioma = 26 letras × 3 niveles = 78 imágenes
    return 26 * 3;
  }

  getDownloadedImagesCountByLanguage(lang: 'es' | 'en'): number {
    const statusMap = this.downloadStatusSubject.value;
    let count = 0;
    for (const [key, status] of statusMap.entries()) {
      if (status.downloaded && key.endsWith(`_${lang}`)) {
        count++;
      }
    }
    return count;
  }

  getAllImageInfo(): Array<{ letter: string; level: number; url: string }> {
    const info: Array<{ letter: string; level: number; url: string }> = [];
    for (const letter of Object.keys(this.getImageUrls())) {
      for (let level = 1; level <= 3; level++) {
        info.push({
          letter,
          level,
          url: this.getImageUrls()[letter][level]
        });
      }
    }
    return info;
  }

  async clearCache(): Promise<void> {
    try {
      const statusMap = this.downloadStatusSubject.value;
      for (const [key, status] of statusMap.entries()) {
        if (status.downloaded) {
          // Extraer el idioma de la clave o usar ambos idiomas
          const keyParts = key.split('_');
          const lang = keyParts.length === 3 ? keyParts[2] : this.currentLanguage;
          const fileName = `${status.letter}_${status.level}_${lang}.jpg`;
          try {
            await Filesystem.deleteFile({
              path: `images/${fileName}`,
              directory: Directory.Data
            });
          } catch (error) {
            console.warn(`⚠️ No se pudo eliminar: ${fileName}`);
          }
        }
      }

      this.downloadStatusSubject.next(new Map());
      await Preferences.remove({ key: 'imageDownloadStatus' });
      this.downloadProgressSubject.next(0);
      console.log('🗑️ Caché de imágenes limpiado');
    } catch (error) {
      console.error('Error limpiando caché:', error);
    }
  }
}
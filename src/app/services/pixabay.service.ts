import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Preferences } from '@capacitor/preferences';

export interface PixabayImage {
  id: number;
  webformatURL: string;
  largeImageURL: string;
  previewURL: string;
  tags: string;
}

export interface PixabayResponse {
  total: number;
  totalHits: number;
  hits: PixabayImage[];
}

@Injectable({
  providedIn: 'root'
})
export class PixabayService {
  private readonly API_KEY = '52799658-18f85bde7fa2f6401cfadead5';
  private readonly BASE_URL = 'https://pixabay.com/api/';
  
  // Caché de URLs para evitar múltiples llamadas a la API
  private imageCache: Map<string, string> = new Map();
  private cacheLoaded = false;

  constructor(private http: HttpClient) {
    this.loadCacheFromStorage();
  }

  /**
   * Buscar imágenes en Pixabay por palabra clave
   * @param query Palabra a buscar
   * @param language Idioma de búsqueda ('es' o 'en')
   * @returns URL de la imagen o null si no se encuentra
   */
  searchImage(query: string, language: 'es' | 'en' = 'es'): Observable<string | null> {
    const cacheKey = `${query}_${language}`;
    
    // Esperar a que el caché esté cargado
    return new Observable(observer => {
      this.waitForCache().then(() => {
        // Revisar si ya está en caché
        if (this.imageCache.has(cacheKey)) {
          observer.next(this.imageCache.get(cacheKey)!);
          observer.complete();
          return;
        }

        // Si no está en caché, hacer la petición a la API
        const params = {
          key: this.API_KEY,
          q: encodeURIComponent(query),
          lang: language,
          image_type: 'photo',
          safesearch: 'true',
          per_page: '3',
          orientation: 'horizontal',
          category: 'education,animals,nature,buildings,transportation'
        };

        const queryString = Object.entries(params)
          .map(([key, value]) => `${key}=${value}`)
          .join('&');

        const url = `${this.BASE_URL}?${queryString}`;
        
        this.http.get<PixabayResponse>(url).pipe(
          map(response => {
            // Validar que la respuesta sea válida
            if (!response || typeof response !== 'object') {
              console.warn(`⚠️ Respuesta inválida de Pixabay para "${query}"`);
              return null;
            }

            if (response.hits && Array.isArray(response.hits) && response.hits.length > 0) {
              // Tomar la primera imagen de calidad web
              const firstHit = response.hits[0];
              if (firstHit && firstHit.webformatURL) {
                const imageUrl = firstHit.webformatURL;
                
                // Guardar en caché
                this.imageCache.set(cacheKey, imageUrl);
                this.saveCacheToStorage();
                
                return imageUrl;
              }
            }
            
            console.warn(`⚠️ No se encontraron imágenes en Pixabay para "${query}"`);
            return null;
          }),
          catchError(error => {
            if (error.status === 429) {
              console.error(`❌ Rate limit excedido en Pixabay para "${query}". Espera un momento.`);
            } else if (error.status === 0) {
              console.error(`❌ Error de red al buscar "${query}". Verifica tu conexión.`);
            } else {
              console.error(`❌ Error ${error.status} buscando "${query}":`, error.message);
            }
            return of(null);
          })
        ).subscribe(
          result => {
            observer.next(result);
            observer.complete();
          },
          error => {
            observer.error(error);
          }
        );
      });
    });
  }

  /**
   * Esperar a que el caché esté cargado
   */
  private async waitForCache(): Promise<void> {
    if (this.cacheLoaded) {
      return;
    }
    await this.loadCacheFromStorage();
  }

  /**
   * Obtener múltiples imágenes para una palabra (diferentes niveles)
   * @param query Palabra base
   * @param language Idioma
   * @param count Número de imágenes a obtener
   */
  searchMultipleImages(query: string, language: 'es' | 'en' = 'es', count: number = 3): Observable<string[]> {
    const params = {
      key: this.API_KEY,
      q: encodeURIComponent(query),
      lang: language,
      image_type: 'photo',
      safesearch: 'true',
      per_page: count.toString(),
      orientation: 'horizontal',
      category: 'education,animals,nature,buildings,transportation'
    };

    const queryString = Object.entries(params)
      .map(([key, value]) => `${key}=${value}`)
      .join('&');

    return this.http.get<PixabayResponse>(`${this.BASE_URL}?${queryString}`).pipe(
      map(response => {
        if (response.hits && response.hits.length > 0) {
          const urls = response.hits.slice(0, count).map(hit => hit.webformatURL);
          
          // Guardar cada URL en caché
          urls.forEach((url, index) => {
            const cacheKey = `${query}_${language}_${index + 1}`;
            this.imageCache.set(cacheKey, url);
          });
          this.saveCacheToStorage();
          
          return urls;
        }
        return [];
      }),
      catchError(error => {
        console.error(`Error buscando imágenes múltiples para "${query}":`, error);
        return of([]);
      })
    );
  }

  /**
   * Obtener imagen desde caché (asíncrono para asegurar que el caché esté cargado)
   */
  async getCachedImage(query: string, language: 'es' | 'en', level?: number): Promise<string | null> {
    await this.waitForCache();
    const cacheKey = level ? `${query}_${language}_${level}` : `${query}_${language}`;
    return this.imageCache.get(cacheKey) || null;
  }

  /**
   * Limpiar caché
   */
  async clearCache(): Promise<void> {
    this.imageCache.clear();
    await Preferences.remove({ key: 'pixabayImageCache' });
  }

  /**
   * Cargar caché desde Capacitor Storage (persistente)
   */
  private async loadCacheFromStorage(): Promise<void> {
    if (this.cacheLoaded) {
      return;
    }

    try {
      const { value } = await Preferences.get({ key: 'pixabayImageCache' });
      if (value) {
        const parsed = JSON.parse(value);
        this.imageCache = new Map(Object.entries(parsed));
        console.log(`📦 Caché de Pixabay cargado: ${this.imageCache.size} imágenes`);
      }
      this.cacheLoaded = true;
    } catch (error) {
      console.error('Error cargando caché de Pixabay:', error);
      this.cacheLoaded = true;
    }
  }

  /**
   * Guardar caché en Capacitor Storage (persistente)
   */
  private async saveCacheToStorage(): Promise<void> {
    try {
      const cacheObj = Object.fromEntries(this.imageCache);
      await Preferences.set({ 
        key: 'pixabayImageCache', 
        value: JSON.stringify(cacheObj) 
      });
    } catch (error) {
      console.error('Error guardando caché de Pixabay:', error);
    }
  }

  /**
   * Obtener estadísticas del caché
   */
  getCacheStats(): { size: number; keys: string[] } {
    return {
      size: this.imageCache.size,
      keys: Array.from(this.imageCache.keys())
    };
  }
}

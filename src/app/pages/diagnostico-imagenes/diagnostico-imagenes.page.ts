import { Component, OnInit } from '@angular/core';
import { ImageCacheService } from '../../services/image-cache.service';
import { LanguageService } from '../../services/language.service';

interface DiagnosticImage {
  letter: string;
  level: number;
  url: string;
  localPath: string | null;
  downloaded: boolean;
  language: string;
}

@Component({
  selector: 'app-diagnostico-imagenes',
  templateUrl: './diagnostico-imagenes.page.html',
  styleUrls: ['./diagnostico-imagenes.page.scss'],
  standalone: false
})
export class DiagnosticoImagenesPage implements OnInit {
  images: DiagnosticImage[] = [];
  loading = false;
  downloadedCount = 0;
  totalCount = 0;
  currentLanguage: 'es' | 'en' = 'es';

  constructor(
    private imageCacheService: ImageCacheService,
    private languageService: LanguageService
  ) { }

  async ngOnInit() {
    this.currentLanguage = this.languageService.getCurrentLanguage();
    await this.loadImages();
  }

  async loadImages() {
    this.loading = true;
    this.images = [];
    this.currentLanguage = this.imageCacheService.getCurrentLanguage();
    
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    this.totalCount = letters.length * 3;
    this.downloadedCount = this.imageCacheService.getDownloadedImagesCount();

    console.log(`🔍 Diagnóstico: Cargando imágenes para idioma ${this.currentLanguage}`);

    for (const letter of letters) {
      for (let level = 1; level <= 3; level++) {
        const url = this.imageCacheService.getImageUrl(letter, level);
        const localPath = await this.imageCacheService.getLocalImagePath(letter, level);
        const downloaded = this.imageCacheService.isImageDownloaded(letter, level);

        this.images.push({
          letter,
          level,
          url,
          localPath,
          downloaded,
          language: this.currentLanguage
        });
      }
    }

    console.log(`✅ Diagnóstico: ${this.downloadedCount} de ${this.totalCount} imágenes descargadas`);
    this.loading = false;
  }

  async refresh(event: any) {
    await this.loadImages();
    if (event && event.target) {
      event.target.complete();
    }
  }

  getImageSrc(image: DiagnosticImage): string {
    return image.localPath || image.url;
  }

  getStatusColor(image: DiagnosticImage): string {
    return image.downloaded ? 'success' : 'warning';
  }

  getStatusText(image: DiagnosticImage): string {
    return image.downloaded ? 'Descargada' : 'No descargada';
  }

  onImageError(event: any) {
    event.target.src = 'assets/icon/favicon.png';
  }
}

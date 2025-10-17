import { Component, OnInit } from '@angular/core';
import { ImageCacheService } from '../../services/image-cache.service';
import { ImageStyleService, Level } from '../../services/image-style.service';

interface ImageTest {
  letter: string;
  level: number;
  word: string;
  url: string;
  localPath: string | null;
  downloaded: boolean;
}

@Component({
  selector: 'app-image-test',
  templateUrl: './image-test.page.html',
  styleUrls: ['./image-test.page.scss'],
  standalone: false
})
export class ImageTestPage implements OnInit {
  images: ImageTest[] = [];
  downloadedCount: number = 0;
  totalCount: number = 78;
  loading: boolean = true;

  constructor(
    private imageCacheService: ImageCacheService,
    private imageStyleService: ImageStyleService
  ) { }

  async ngOnInit() {
    await this.loadImages();
  }

  async loadImages() {
    this.loading = true;
    // Asegurarse de que el idioma está configurado
    const currentLang = this.imageStyleService.getCurrentLanguage();
    console.log(`📊 Cargando imágenes para idioma: ${currentLang}`);
    
    const allLetters = this.imageStyleService.getAllLetters();
    const imagesArray: ImageTest[] = [];

    for (const letterData of allLetters) {
      for (let level = 1; level <= 3; level++) {
        // Cambiar el nivel temporalmente para obtener la palabra correcta
        const previousLevel = this.imageStyleService.getCurrentLevel();
        this.imageStyleService.setLevel(level as Level);
        
        const word = this.imageStyleService.getWordForLetter(letterData.letter);
        
        // Restaurar el nivel anterior
        this.imageStyleService.setLevel(previousLevel);
        
        if (word) {
          const url = this.imageCacheService.getImageUrl(letterData.letter, level);
          const downloaded = this.imageCacheService.isImageDownloaded(letterData.letter, level);
          let localPath: string | null = null;

          if (downloaded) {
            localPath = await this.imageCacheService.getLocalImagePath(letterData.letter, level);
          }

          imagesArray.push({
            letter: letterData.letter,
            level,
            word: word,
            url,
            localPath,
            downloaded
          });
        }
      }
    }

    this.images = imagesArray;
    this.downloadedCount = this.imageCacheService.getDownloadedImagesCount();
    this.totalCount = this.imageCacheService.getTotalImagesCount();
    this.loading = false;
  }

  async refresh() {
    await this.loadImages();
  }

  async downloadAll() {
    try {
      await this.imageCacheService.downloadAllImages();
      await this.loadImages();
    } catch (error) {
      console.error('Error downloading images:', error);
    }
  }

  async clearAll() {
    await this.imageCacheService.clearCache();
    await this.loadImages();
  }

}

import { Injectable } from '@angular/core';

export interface AdConfig {
  enabled: boolean;
  adClient: string; // Tu Google AdSense client ID (ca-pub-XXXXXXXXXXXXXXXX)
  adSlots: {
    header: string;
    footer: string;
    sidebar: string;
    inContent: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AdsService {
  private config: AdConfig = {
    enabled: false, // ⚠️ Cambia a true cuando AdSense esté aprobado y tengas los Slot IDs
    adClient: 'ca-pub-8346844101736245', // ✅ Tu ID de AdSense
    adSlots: {
      header: '1234567890', // ⚠️ Reemplaza con tu Slot ID real cuando crees las unidades
      footer: '1234567891', // ⚠️ Reemplaza con tu Slot ID real cuando crees las unidades
      sidebar: '1234567892', // ⚠️ Reemplaza con tu Slot ID real cuando crees las unidades
      inContent: '1234567893' // ⚠️ Reemplaza con tu Slot ID real cuando crees las unidades
    }
  };

  private adsbygoogle: any;

  constructor() {
    // Inicializar cuando se carga el servicio
    if (this.config.enabled && typeof window !== 'undefined') {
      this.loadAdSenseScript();
    }
  }

  /**
   * Carga el script de Google AdSense
   */
  private loadAdSenseScript(): void {
    if (document.getElementById('adsbygoogle-script')) {
      return; // Ya está cargado
    }

    const script = document.createElement('script');
    script.id = 'adsbygoogle-script';
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${this.config.adClient}`;
    script.crossOrigin = 'anonymous';
    
    script.onerror = () => {
      console.error('Error loading AdSense script');
    };

    document.head.appendChild(script);
  }

  /**
   * Verifica si los anuncios están habilitados
   */
  isEnabled(): boolean {
    return this.config.enabled;
  }

  /**
   * Obtiene el client ID de AdSense
   */
  getAdClient(): string {
    return this.config.adClient;
  }

  /**
   * Obtiene el slot ID para una posición específica
   */
  getAdSlot(position: 'header' | 'footer' | 'sidebar' | 'inContent'): string {
    return this.config.adSlots[position];
  }

  /**
   * Inicializa un anuncio específico
   */
  pushAd(): void {
    if (!this.config.enabled) {
      return;
    }

    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error('Error pushing ad:', e);
    }
  }

  /**
   * Actualiza la configuración de anuncios
   */
  updateConfig(config: Partial<AdConfig>): void {
    this.config = { ...this.config, ...config };
    
    if (this.config.enabled) {
      this.loadAdSenseScript();
    }
  }

  /**
   * Habilita o deshabilita los anuncios
   */
  setEnabled(enabled: boolean): void {
    this.config.enabled = enabled;
    
    if (enabled) {
      this.loadAdSenseScript();
    }
  }
}

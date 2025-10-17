import { Injectable } from '@angular/core';

declare global {
  interface Window {
    monetag?: any;
  }
}

export interface MonetagConfig {
  zoneId: number;
  domain: string;
  enabled: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MonetagService {
  private config: MonetagConfig = {
    zoneId: 10056336,
    domain: '3nbf4.com',
    enabled: true
  };

  constructor() {
    this.initializeMonetagScript();
  }

  /**
   * Initialize Monetag script for push notifications and other ad formats
   */
  private initializeMonetagScript(): void {
    if (!this.config.enabled) {
      console.log('Monetag is disabled');
      return;
    }

    // Service worker is already loaded from index.html
    console.log('Monetag service worker configured');
  }

  /**
   * Load Monetag banner ads (if you have banner zone IDs)
   */
  loadBannerAd(containerId: string, bannerZoneId: number): void {
    if (!this.config.enabled) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = `https://${this.config.domain}/tag.min.js`;
    script.setAttribute('data-zone', bannerZoneId.toString());
    
    const container = document.getElementById(containerId);
    if (container) {
      container.appendChild(script);
      console.log(`Monetag banner ad loaded in ${containerId}`);
    }
  }

  /**
   * Load Monetag native ads
   */
  loadNativeAd(containerId: string, nativeZoneId: number): void {
    if (!this.config.enabled) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = `https://${this.config.domain}/native.min.js`;
    script.setAttribute('data-zone', nativeZoneId.toString());
    
    const container = document.getElementById(containerId);
    if (container) {
      container.appendChild(script);
      console.log(`Monetag native ad loaded in ${containerId}`);
    }
  }

  /**
   * Load Monetag interstitial ads
   */
  loadInterstitialAd(interstitialZoneId: number): void {
    if (!this.config.enabled) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = `https://${this.config.domain}/inter.min.js`;
    script.setAttribute('data-zone', interstitialZoneId.toString());
    
    document.head.appendChild(script);
    console.log('Monetag interstitial ad loaded');
  }

  /**
   * Get current configuration
   */
  getConfig(): MonetagConfig {
    return { ...this.config };
  }

  /**
   * Update configuration
   */
  updateConfig(config: Partial<MonetagConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Enable Monetag
   */
  enable(): void {
    this.config.enabled = true;
    console.log('Monetag enabled');
  }

  /**
   * Disable Monetag
   */
  disable(): void {
    this.config.enabled = false;
    console.log('Monetag disabled');
  }
}

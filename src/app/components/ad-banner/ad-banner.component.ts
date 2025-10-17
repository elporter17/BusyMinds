import { Component, Input, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { AdsService } from '../../services/ads.service';

@Component({
  selector: 'app-ad-banner',
  template: `
    <div class="ad-container" *ngIf="adsService.isEnabled()" [ngClass]="'ad-' + position">
      <div class="ad-label">{{ label }}</div>
      <ins #adElement
           class="adsbygoogle"
           [attr.data-ad-client]="adsService.getAdClient()"
           [attr.data-ad-slot]="adsService.getAdSlot(position)"
           [attr.data-ad-format]="format"
           [attr.data-full-width-responsive]="fullWidthResponsive">
      </ins>
    </div>
  `,
  styles: [`
    .ad-container {
      margin: 15px 0;
      padding: 10px;
      background: rgba(0, 0, 0, 0.02);
      border-radius: 8px;
      text-align: center;
    }

    .ad-label {
      font-size: 0.7rem;
      color: #999;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 5px;
      font-weight: 500;
    }

    .ad-header {
      margin-bottom: 20px;
    }

    .ad-footer {
      margin-top: 20px;
      margin-bottom: 10px;
    }

    .ad-sidebar {
      position: sticky;
      top: 20px;
    }

    .ad-inContent {
      margin: 25px 0;
    }

    .adsbygoogle {
      display: block;
    }

    /* Dark mode support */
    @media (prefers-color-scheme: dark) {
      .ad-container {
        background: rgba(255, 255, 255, 0.05);
      }
      
      .ad-label {
        color: #666;
      }
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .ad-container {
        margin: 10px 0;
        padding: 8px;
      }

      .ad-sidebar {
        display: none; /* Ocultar sidebar en móvil */
      }
    }
  `]
})
export class AdBannerComponent implements OnInit, AfterViewInit {
  @Input() position: 'header' | 'footer' | 'sidebar' | 'inContent' = 'inContent';
  @Input() format: string = 'auto';
  @Input() fullWidthResponsive: string = 'true';
  @Input() label: string = 'Advertisement';

  @ViewChild('adElement') adElement?: ElementRef;

  constructor(public adsService: AdsService) {}

  ngOnInit(): void {
    // Configuración según la posición
    this.configureAdByPosition();
  }

  ngAfterViewInit(): void {
    // Inicializar el anuncio después de que la vista esté lista
    if (this.adsService.isEnabled()) {
      setTimeout(() => {
        this.adsService.pushAd();
      }, 100);
    }
  }

  private configureAdByPosition(): void {
    switch (this.position) {
      case 'header':
        this.format = 'horizontal';
        break;
      case 'footer':
        this.format = 'horizontal';
        break;
      case 'sidebar':
        this.format = 'vertical';
        this.fullWidthResponsive = 'false';
        break;
      case 'inContent':
        this.format = 'auto';
        break;
    }
  }
}

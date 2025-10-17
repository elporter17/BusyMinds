import { Component, Input, OnInit, AfterViewInit } from '@angular/core';
import { MonetagService } from '../../services/monetag.service';

@Component({
  selector: 'app-monetag-banner',
  templateUrl: './monetag-banner.component.html',
  styleUrls: ['./monetag-banner.component.scss'],
  standalone: false
})
export class MonetagBannerComponent implements OnInit, AfterViewInit {
  @Input() zoneId!: number;
  @Input() position: 'header' | 'footer' | 'sidebar' | 'inContent' = 'inContent';
  @Input() format: 'banner' | 'native' = 'banner';
  
  containerId: string = '';

  constructor(private monetagService: MonetagService) {}

  ngOnInit(): void {
    // Generate unique container ID
    this.containerId = `monetag-${this.position}-${Math.random().toString(36).substr(2, 9)}`;
  }

  ngAfterViewInit(): void {
    // Load ad after view is initialized
    setTimeout(() => {
      if (this.format === 'banner') {
        this.monetagService.loadBannerAd(this.containerId, this.zoneId);
      } else {
        this.monetagService.loadNativeAd(this.containerId, this.zoneId);
      }
    }, 500);
  }
}

import { TestBed } from '@angular/core/testing';
import { AdsService } from './ads.service';

describe('AdsService', () => {
  let service: AdsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should be disabled by default', () => {
    expect(service.isEnabled()).toBe(false);
  });

  it('should return ad client ID', () => {
    const adClient = service.getAdClient();
    expect(adClient).toContain('ca-pub-');
  });

  it('should return ad slot for each position', () => {
    expect(service.getAdSlot('header')).toBeDefined();
    expect(service.getAdSlot('footer')).toBeDefined();
    expect(service.getAdSlot('sidebar')).toBeDefined();
    expect(service.getAdSlot('inContent')).toBeDefined();
  });

  it('should enable/disable ads', () => {
    service.setEnabled(true);
    expect(service.isEnabled()).toBe(true);
    
    service.setEnabled(false);
    expect(service.isEnabled()).toBe(false);
  });
});

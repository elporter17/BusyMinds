import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { AdBannerComponent } from './ad-banner.component';
import { AdsService } from '../../services/ads.service';

describe('AdBannerComponent', () => {
  let component: AdBannerComponent;
  let fixture: ComponentFixture<AdBannerComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AdBannerComponent ],
      imports: [IonicModule.forRoot()],
      providers: [AdsService]
    }).compileComponents();

    fixture = TestBed.createComponent(AdBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default position as inContent', () => {
    expect(component.position).toBe('inContent');
  });

  it('should have default format as auto', () => {
    expect(component.format).toBe('auto');
  });

  it('should configure ad by position', () => {
    component.position = 'header';
    component.ngOnInit();
    expect(component.format).toBe('horizontal');

    component.position = 'sidebar';
    component.ngOnInit();
    expect(component.format).toBe('vertical');
  });
});

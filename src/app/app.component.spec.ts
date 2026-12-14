import { TestBed } from '@angular/core/testing';
import { AppModule } from './app.module';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('should create the app', () => {
    expect(TestBed.createComponent(AppComponent).componentInstance).toBeTruthy();
  });

  it('should have the uploadFile title', () => {
    expect(TestBed.createComponent(AppComponent).componentInstance.title).toBe('uploadFile');
  });

  it('should render the uploader', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-uploader input[type=file]')).toBeTruthy();
    fixture.destroy();
  });
});

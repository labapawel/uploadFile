import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UploaderComponent } from './uploader.component';

describe('UploaderComponent', () => {
  let component: UploaderComponent;
  let fixture: ComponentFixture<UploaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UploaderComponent],
      imports: [CommonModule, FormsModule],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
    fixture = TestBed.createComponent(UploaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens the file picker', () => {
    const input = fixture.nativeElement.querySelector('input[type=file]');
    const click = vi.spyOn(input, 'click');
    component.btSend();
    expect(click).toHaveBeenCalledOnce();
  });

  it('stops polling when destroyed', () => {
    const subscription = component.interv;
    fixture.destroy();
    expect(subscription.closed).toBe(true);
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedbackSlider } from './feedback-slider';

describe('FeedbackSlider', () => {
  let component: FeedbackSlider;
  let fixture: ComponentFixture<FeedbackSlider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedbackSlider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeedbackSlider);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

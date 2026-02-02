import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoSlideComponent } from './video-slide';

describe('VideoSlide', () => {
  let component: VideoSlideComponent;
  let fixture: ComponentFixture<VideoSlideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoSlideComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoSlideComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

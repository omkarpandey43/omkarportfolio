import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PadhLoComponent } from './padh-lo.component';

describe('PadhLoComponent', () => {
  let component: PadhLoComponent;
  let fixture: ComponentFixture<PadhLoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PadhLoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PadhLoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

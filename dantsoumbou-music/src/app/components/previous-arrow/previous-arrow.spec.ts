import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviousArrow } from './previous-arrow';

describe('PreviousArrow', () => {
  let component: PreviousArrow;
  let fixture: ComponentFixture<PreviousArrow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviousArrow],
    }).compileComponents();

    fixture = TestBed.createComponent(PreviousArrow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

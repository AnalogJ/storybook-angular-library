import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyLibrary2Component } from './my-library2.component';

describe('MyLibrary2Component', () => {
  let component: MyLibrary2Component;
  let fixture: ComponentFixture<MyLibrary2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyLibrary2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyLibrary2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

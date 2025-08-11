import { TestBed } from '@angular/core/testing';

import { MyLibrary2Service } from './my-library2.service';

describe('MyLibrary2Service', () => {
  let service: MyLibrary2Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MyLibrary2Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

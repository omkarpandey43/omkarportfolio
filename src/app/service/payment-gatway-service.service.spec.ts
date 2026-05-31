import { TestBed } from '@angular/core/testing';

import { PaymentGatwayServiceService } from './payment-gatway-service.service';

describe('PaymentGatwayServiceService', () => {
  let service: PaymentGatwayServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaymentGatwayServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

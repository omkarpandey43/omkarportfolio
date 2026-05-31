import { Injectable } from '@angular/core';
import { PaymentDataModel } from '../model/payment-data-model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PaymentGatwayServiceService {
  constructor(private http: HttpClient) { }
  
  private apiUrl = 'http://localhost:8080/api/';

  paymentGatway(paymentData: PaymentDataModel):Observable<any> {
    var urlStr = `${this.apiUrl+ "payment_razorpay/create_order"}`;
    return this.http.post(urlStr, paymentData);
  }

}

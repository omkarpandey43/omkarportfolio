import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomePageComponentComponent } from './component/home-page-component/home-page-component.component';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentGatwayServiceService } from './service/payment-gatway-service.service';
import { PaymentDataModel } from './model/payment-data-model';
import { HttpClient } from '@angular/common/http';
import { AirportService } from './service/airport-service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule,RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular_test';

  paymentData: PaymentDataModel = new PaymentDataModel;
  constructor(private _serve: PaymentGatwayServiceService,private _serveo: AirportService, private https: HttpClient) {

  }
  ngOnInit(): void {  }
  pay() {
    if (!this.paymentData.payment || this.paymentData.payment <= 0) {
      alert("amount is required");
    }

    this._serve.paymentGatway(this.paymentData).subscribe(data => {
      this.paymentData = data;
      alert("payment is successfully...")
    })
  }

searchText: string = '';
result: any;

onSearch() {
  if (!this.searchText || this.searchText.length <= 2) {
    return;
  }
  this._serveo.searchAirport(this.searchText)
    .subscribe(res => {
      this.result = res;
      console.log(res);
    });
}
}

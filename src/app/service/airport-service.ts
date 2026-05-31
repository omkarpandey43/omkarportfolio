import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'   // ⭐ ye must hai
})


export class AirportService {



private apiUrl='http://localhost:8080';///api/airports
constructor(private https: HttpClient){}

//  saveUser(userDetails:UserDeatails):Observable<any>{
//            var url=`${this.apiUrl+ "/UserController/createUser"}`;
//         return this.https.post(url ,userDetails);
//     }

// searchAirport(keyword: string) {
//      const url = `${this.apiUrl}/search`;///AirportController
//     const body = { keyword: keyword };
//     return this.https.post<any[]>(url, body); //AirportEntity[]
  
//   }

searchAirport(keyword: string) {
  const url = `${this.apiUrl}/api/airports/search`;
  return this.https.get<any[]>(url, { params: { keyword: keyword } });
}

}


//this.https.get<any>(`http://localhost:8080/api/airports/search?keyword=${keyword}`);

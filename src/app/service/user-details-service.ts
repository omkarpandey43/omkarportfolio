import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserDeatails } from "../model/user-deatails";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'   // ⭐ ye must hai
})

export class UserDetailsService {

constructor(private https: HttpClient){


}
private apiUrl='http://localhost:8080';
    saveUser(userDetails:UserDeatails):Observable<any>{
           var url=`${this.apiUrl+ "/UserController/createUser"}`;

        return this.https.post(url ,userDetails);

    }

    getUserList(): Observable<any[]> {
      var url=`${this.apiUrl+ "/UserController/list"}`;
    return this.https.get<any[]>(url);
  }

}

import { Component } from '@angular/core';
// import { FooterComponentComponent } from '../footer-component/footer-component.component';
// import { MainPageComponentComponent } from '../main-page-component/main-page-component.component';
// import { SidebarComponentComponent } from '../sidebar-component/sidebar-component.component';
import { PortfolioComponent } from '../portfolio/portfolio.component';
// import { Router } from 'express';
import { Router, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserDeatails } from '../../model/user-deatails';
import { UserDetailsService } from '../../service/user-details-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-page-component',
  standalone: true,
  imports: [FormsModule,CommonModule],//,RouterOutlet
  templateUrl: './home-page-component.component.html',
  styleUrl: './home-page-component.component.css'
})
export class HomePageComponentComponent {

userDeatails:UserDeatails=new UserDeatails;
userList:any[] = [];

  constructor(private router:Router,private _service:UserDetailsService){}
ngOnInit(): void {
  this.getUserlist()
}


ok(){
  this.router.navigate(['/create-answer'])
}

SaveUserDetails(userDeatails:UserDeatails){
  this._service.saveUser(this.userDeatails).subscribe(
    (data)=>{
      alert("data save success...")
    },
    (error)=>console.log("failed...")
  )

}

getUserlist() {
    this._service.getUserList().subscribe({
      next: (res) => {
        this.userList = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

gotopadhlo(){
  //  this.router.navigate(['/create-answer'])
  this.router.navigate(['/home/padhlo']);
}

}

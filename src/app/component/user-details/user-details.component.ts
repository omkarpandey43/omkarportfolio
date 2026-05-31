import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { UserDetailsService } from '../../service/user-details-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-details',
  imports: [CommonModule],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.css'
})
export class UserDetailsComponent implements OnInit {
  userList: any[] = [];
  
  isLoading = false;
  errorMessage = '';

  constructor(private router: Router, private userDetailsService: UserDetailsService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.getUserList();
    }
  }

  getUserList(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.userDetailsService.getUserList().subscribe({
      next: (res) => {
       this.userList = res;
       this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'User data load nahi ho paya. Backend service check karein.';
        this.isLoading = false;
      }
    });
  }

  goToCreateUserComponent(): void {
  this.router.navigate(['/create-user']);
  }
}

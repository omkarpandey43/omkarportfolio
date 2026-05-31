import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserDeatails } from '../../model/user-deatails';
import { UserDetailsService } from '../../service/user-details-service';

@Component({
  selector: 'app-create-user',
  imports: [CommonModule, FormsModule],
  templateUrl: './create-user.component.html',
  styleUrl: './create-user.component.css'
})
export class CreateUserComponent {
  userDetails: UserDeatails = new UserDeatails();
  isSaving = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private userDetailsService: UserDetailsService,
    private router: Router
  ) {}

  saveUser(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.userDetails.name || !this.userDetails.email) {
      this.errorMessage = 'Name aur email required hai.';
      return;
    }

    this.isSaving = true;

    this.userDetailsService.saveUser(this.userDetails).subscribe({
      next: () => {
        this.isSaving = false;
        this.successMessage = 'User successfully save ho gaya.';
        this.userDetails = new UserDeatails();
      },
      error: (err) => {
        console.error(err);
        this.isSaving = false;
        this.errorMessage = 'User save nahi ho paya. Backend service check karein.';
      }
    });
  }

  goToUserList(): void {
    this.router.navigate(['/user_details']);
  }

}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-create-answer',
  standalone: true,
  imports: [CommonModule,RouterOutlet],
  templateUrl: './create-answer.component.html',
  styleUrl: './create-answer.component.css'
})
export class CreateAnswerComponent {
  constructor(private router:Router){

  }
ngOnInit(): void {
  
}
goToChild(){
  this.router.navigate(['/create-answer/child']);
}

}

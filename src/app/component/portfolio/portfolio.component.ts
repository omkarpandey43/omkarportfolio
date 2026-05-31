import { Component } from '@angular/core';
import { Router } from '@angular/router';

// Interfaces structure data explicitly for safety
interface SolutionCard {
  title: string;
  description: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [], // Add CommonModule here if using older Angular versions instead of @for
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioComponent {

  constructor(private router: Router) {

  }
  // Component State Tracking
  public isMenuOpen: boolean = false;

  // Mock data representing the page items natively
  public solutions: SolutionCard[] = [
    {
      title: 'Enterprise LAN Solutions',
      description: 'Complete portfolio of enterprise networking structured cabling solutions including single mode and OM3 fiber.'
    },
    {
      title: 'STL Store',
      description: 'Your Virtual Marketplace for Cutting-Edge Optical Networking and high-performance digital infrastructure.'
    },
    {
      title: 'Neox Platform',
      description: 'Leading provider of next-generation voice services with unmatched expertise in cloud IP technology.'
    }
  ];

  // Alternates state of the responsive overlay menu
  public toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // Closes the menu context upon interaction
  public closeMenu(): void {
    this.isMenuOpen = false;
  }

  /**
   * Accepts a target HTML structure reference and seamlessly 
   * scrolls the current viewport into view.
   */
  public scrollToFeatures(targetElement: HTMLElement): void {
    targetElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'nearest'
    });
  }


    public goToUserComponent(event: MouseEvent): void {
    event.preventDefault();
    this.router.navigate(['/user_details']);
  }
}
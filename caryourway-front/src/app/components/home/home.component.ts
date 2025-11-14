import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  constructor(private readonly router: Router) {}

  goToClient(): void {
    this.router.navigate(['/client']);
  }

  goToCommercial(): void {
    this.router.navigate(['/commercial']);
  }
}

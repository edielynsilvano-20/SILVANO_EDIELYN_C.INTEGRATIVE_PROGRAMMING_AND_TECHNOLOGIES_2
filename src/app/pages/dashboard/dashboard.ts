import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {

  constructor(private router: Router) {}

  goProfile() {
    this.router.navigate(['/profile']);
  }

  goRegister() {
    this.router.navigate(['/register']);
  }

  logout() {
    this.router.navigate(['/']);
  }
}
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  // 🔥 ADD THESE (THIS FIXES YOUR ERROR)
  username: string = '';
  password: string = '';

  isLoggedIn: boolean = false;
  view: string = 'dashboard';

  login() {
    if (this.username && this.password) {
      this.isLoggedIn = true;
      this.view = 'dashboard';
    } else {
      alert('Please enter username and password');
    }
  }

  logout() {
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
  }

  setView(page: string) {
    this.view = page;
  }
}
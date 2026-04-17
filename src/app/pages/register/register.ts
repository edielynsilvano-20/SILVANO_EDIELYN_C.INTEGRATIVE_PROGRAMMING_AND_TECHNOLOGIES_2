import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html'
})
export class RegisterComponent {

  name = '';
  username = '';
  email = '';
  role = 'user';

  users: any[] = [];

  register() {
    this.users.push({
      name: this.name,
      username: this.username,
      email: this.email,
      role: this.role
    });
  }
}
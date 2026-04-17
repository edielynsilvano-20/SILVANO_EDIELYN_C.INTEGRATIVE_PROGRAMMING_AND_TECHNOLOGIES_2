import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  // PAGE CONTROL
  page: 'login' | 'register' | 'dashboard' = 'login';
  view: 'home' | 'profile' = 'home';

  // INPUT FIELDS
  username = '';
  password = '';

  // ERRORS
  usernameError = '';
  passwordError = '';

  // SEARCH
  searchText = '';

  // USERS
  users: any[] = [];

  // ================= LOGIN =================
  login() {
    this.usernameError = '';
    this.passwordError = '';

    let valid = true;

    if (!this.username) {
      this.usernameError = 'Username is required';
      valid = false;
    }

    if (!this.password) {
      this.passwordError = 'Password is required';
      valid = false;
    }

    if (!valid) return;

    const foundUser = this.users.find(
      u => u.username === this.username && u.password === this.password
    );

    if (foundUser) {
      this.page = 'dashboard';
      this.view = 'home';
    } else {
      this.passwordError = 'Invalid username or password';
    }
  }

  // ================= REGISTER =================
  registerUser() {
    this.usernameError = '';
    this.passwordError = '';

    let valid = true;

    if (!this.username) {
      this.usernameError = 'Username is required';
      valid = false;
    }

    if (!this.password) {
      this.passwordError = 'Password is required';
      valid = false;
    }

    if (!valid) return;

    const exists = this.users.find(u => u.username === this.username);

    if (exists) {
      this.usernameError = 'Username already exists';
      return;
    }

    this.users.push({
      username: this.username,
      password: this.password
    });

    this.username = '';
    this.password = '';
  }

  // ================= DELETE =================
  deleteUser(user: any) {
    this.users = this.users.filter(u => u !== user);
  }

  // ================= EDIT =================
  editUser(user: any) {
    this.username = user.username;
    this.password = user.password;

    this.deleteUser(user);
  }

  // ================= SEARCH =================
  filteredUsers() {
    return this.users.filter(u =>
      u.username.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // ================= LOGOUT =================
  logout() {
    this.username = '';
    this.password = '';
    this.page = 'login';
  }

  // ================= NAVIGATION =================
  goTo(page: any) {
    this.page = page;
  }

  setView(v: any) {
    this.view = v;
  }
}
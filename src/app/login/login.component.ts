import { Component } from '@angular/core';

import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  title = "Login Page"; // interpolation
  username = "";
  password = "";
  isLoggedIn = false;

  login() {
  if (this.username && this.password) {
    this.router.navigate(['/dashboard']);
  } else {
    alert('Enter credentials');
  }
}
  constructor(private router: Router) {}
}

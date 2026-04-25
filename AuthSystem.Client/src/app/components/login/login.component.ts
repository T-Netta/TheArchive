import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service'; // Ensure this path matches your folder structure

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  isLoginMode = true;
  errorMessage = '';
  confirmPassword = '';
  
  loginData = {
    username: '',
    password: '',
    email: ''
  };

  strengthWidth = '0%';
  passwordColor = 'transparent';

  // FIX: Injected AuthService into the constructor
  constructor(private authService: AuthService, private router: Router) {}

  onSwitchMode() {
    this.isLoginMode = !this.isLoginMode;
    this.errorMessage = '';
    this.loginData.password = '';
    this.confirmPassword = '';
    this.strengthWidth = '0%';
  }

  // --- Password Validation Helpers ---
  hasSymbol(str: string): boolean {
    const format = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;
    return format.test(str);
  }

  hasNumber(str: string): boolean {
    return /\d/.test(str);
  }

  checkPasswordStrength() {
    const pwd = this.loginData.password || '';
    let strength = 0;

    if (pwd.length >= 8) strength += 33;
    if (this.hasSymbol(pwd)) strength += 33;
    if (this.hasNumber(pwd)) strength += 34;

    this.strengthWidth = strength + '%';

    if (strength < 34) this.passwordColor = '#e74c3c'; // Red
    else if (strength < 100) this.passwordColor = '#f1c40f'; // Yellow
    else this.passwordColor = '#2ecc71'; // Green
  }

onSubmit() {
  if (this.isLoginMode) {
    this.authService.login(this.loginData).subscribe({
      next: (response: any) => {
        // 1. Capture the token regardless of casing (Token vs token)
        const token = response.token || response.Token;
        console.log("DEBUG: Full Server Response:", response); 
        if (token) {
          localStorage.setItem('authToken', token);
          console.log("Archive Token Stored.");
        } else {
          console.error("No token found in server response!");
        }

        // 2. Capture the Role
       const roleIdFromDb = Number(response.roleId || response.RoleId);
  let roleName = roleIdFromDb === 3 ? 'Admin' : (roleIdFromDb === 2 ? 'Librarian' : 'Researcher');
  localStorage.setItem('userRole', roleName);

        localStorage.setItem('userRole', roleName);
        
        console.log(`Access Granted. Level: ${roleName}`);
        this.router.navigate(['/dashboard']);
      },
      error: (err: any) => {
        this.errorMessage = "Credentials rejected by The Archive.";
      }
    });
  } 
  // ... rest of your registration logic
}


}
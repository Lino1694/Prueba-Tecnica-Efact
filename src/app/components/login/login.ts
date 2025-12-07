import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private auth: Auth, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      console.log('Attempting login with:', { username, password: password.substring(0, 10) + '...' });

      this.auth.login(username, password).subscribe({
        next: (response: any) => {
          console.log('Login successful:', response);
          this.auth.setToken(response.access_token);
          this.router.navigate(['/documents']);
        },
        error: (error) => {
          console.error('Login error:', error);
          this.errorMessage = `Login failed: ${error.message || 'Please check your credentials.'}`;
        }
      });
    }
  }
}

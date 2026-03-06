import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterModel } from '../../models/register.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  model: RegisterModel = {
    username: '',
    email: '',
    password: '',
    role: 'Employee' 
  };

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    if (!this.model.role) {
      alert('Please select a role');
      return;
    }

    this.auth.register(this.model).subscribe({
      next: res => {
        alert('Registered successfully! Please login.');
        this.router.navigate(['/login']);
      },
      error: err => {
        alert('Registration failed: ' + (err.error || 'Unknown error'));
      }
    });
  }
}
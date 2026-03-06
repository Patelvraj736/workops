import { Component } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Router, RouterModule } from '@angular/router'
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],   // 👈 ADD THIS
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  email = ''
  password = ''

  constructor(private http: HttpClient, private router: Router) {}

  login() {

    const data = {
      email: this.email,
      password: this.password
    }

    this.http.post<any>('http://localhost:5197/api/auth/login', data)
      .subscribe(res => {

        localStorage.setItem('token', res.token)
        localStorage.setItem('role', res.role)

        if(res.role === 'Admin'){
          this.router.navigate(['/admin'])
        } else {
          this.router.navigate(['/employee'])
        }

      })
  }

}
import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { LoginModel } from '../models/login.model'
import { RegisterModel } from '../models/register.model'
import { environment } from '../../environments/environment'
import { Router } from '@angular/router'

@Injectable({ providedIn: 'root' })
export class AuthService {
  apiUrl = environment.apiUrl

  constructor(private http: HttpClient, private router: Router) {}

  register(data: RegisterModel){
    return this.http.post(this.apiUrl + '/auth/register', data)
  }

  login(data: LoginModel){
    return this.http.post<any>(this.apiUrl + '/auth/login', data)
  }

  // Token & role helpers
  saveSession(token: string, role: string) {
    localStorage.setItem('token', token)
    localStorage.setItem('role', role)
  }

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    this.router.navigate(['/login'])
  }

  getToken() {
    return localStorage.getItem('token')
  }

  getRole() {
    return localStorage.getItem('role')
  }

  isLoggedIn(): boolean {
    return !!this.getToken()
  }
}
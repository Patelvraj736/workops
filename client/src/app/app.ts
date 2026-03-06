import { Component } from '@angular/core'
import { RouterOutlet, RouterLink } from '@angular/router'
import { CommonModule } from '@angular/common'
import { Router } from '@angular/router'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  constructor(private router: Router) {}

  isLoggedIn() {
    return localStorage.getItem('token') !== null
  }

  role() {
    return localStorage.getItem('role')
  }

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('role')

    this.router.navigate(['/'])
  }

}
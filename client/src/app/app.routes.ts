import { Routes } from '@angular/router'
import { Home } from './pages/home/home'
import { Login } from './pages/login/login'
import { Register } from './pages/register/register'
import { Admin } from './pages/admin/admin'
import { Employee } from './pages/employee/employee'
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

export const routes: Routes = [

{ path:'', component: Home },
{ path:'login', component: Login },
{ path:'register', component: Register },
 {
    path: 'admin',
    component: Admin,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'Admin' }
  },
  {
    path: 'employee',
    component: Employee,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'Employee' }
  }

]
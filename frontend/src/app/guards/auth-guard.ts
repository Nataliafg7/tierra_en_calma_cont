import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const user = localStorage.getItem('usuario');
    if (user) {
      return true; 
    } else {
      alert('Debes iniciar sesión primero');
      this.router.navigate(['/login']); 
      return false;
    }
  }
}

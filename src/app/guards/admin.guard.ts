
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { catchError, map, of } from 'rxjs';

export const adminGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.checkSession().pipe(

    map((response) => {

      if (response.success && response.user?.role === 'admin') {
        return true;
      }

      router.navigate(['/admin/connexion']);
      return false;

    }),

    catchError(() => {
      router.navigate(['/admin/connexion']);
      return of(false);
    })

  );
};


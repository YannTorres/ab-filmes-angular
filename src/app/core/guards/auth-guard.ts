import { inject } from '@angular/core';
import { CanActivateFn, GuardResult, MaybeAsync, Router } from '@angular/router';
import { UserTokenStore } from '../services/user-token-store';
import { UserApi } from '../services/user-api';
import { catchError, map, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state): MaybeAsync<GuardResult> => {
  const userToken = inject(UserTokenStore);
  const userApi = inject(UserApi);
  const router = inject(Router);

  const loginRoute = router.createUrlTree(['/auth/login']);

  const HAS_TOKEN = userToken.hasToken();
  if (!HAS_TOKEN) return loginRoute;

  return userApi.validateToken().pipe(
    map(() => true),
    catchError(() => {
      userToken.removeToken();

      return of(loginRoute);
    }),
  );
};

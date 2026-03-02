import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IUserTokenSucessAuthResponse } from '../../shared/models/user-token-sucess-auth-response';

@Injectable({
  providedIn: 'root',
})
export class UserApi {
  private readonly _httpClient = inject(HttpClient);

  validateToken() {
    return this._httpClient.get<IUserTokenSucessAuthResponse>(
      'http://localhost:3000/users/validate-token',
    );
  }
}

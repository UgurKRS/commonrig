import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { finalize, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface User {
  id: number;
  name: string;
  email: string;
  city: string;
  bio: string | null;
  role: 'musician' | 'moderator' | 'admin';
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  city: string;
}

interface AuthResponse {
  user: User;
  token: string;
}

const TOKEN_KEY = 'commonrig_token';
const USER_KEY = 'commonrig_user';

@Service()
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly currentUser = signal<User | null>(this.storedUser());

  readonly user = this.currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${environment.apiUrl}/login`, { email, password })
      .pipe(tap((response) => this.saveSession(response)));
  }

  register(data: RegisterData): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${environment.apiUrl}/register`, data)
      .pipe(tap((response) => this.saveSession(response)));
  }

  // Aunque la API falle, la sesión local se cierra igual
  logout(): Observable<unknown> {
    return this.http.post(`${environment.apiUrl}/logout`, {}).pipe(finalize(() => this.clearSession()));
  }

  token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private saveSession(response: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USER_KEY, JSON.stringify(response.user));
    this.currentUser.set(response.user);
  }

  private clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUser.set(null);
  }

  private storedUser(): User | null {
    const user = localStorage.getItem(USER_KEY);
    return user ? (JSON.parse(user) as User) : null;
  }
}

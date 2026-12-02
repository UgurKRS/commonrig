import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export type GearCondition = 'new' | 'very_good' | 'good' | 'fair';

export interface GearItem {
  id: number;
  brand: string;
  model: string;
  condition: GearCondition;
  photo_path: string | null;
  is_available: boolean;
  category: { id: number; name: string };
  owner: { id: number; name: string; city: string };
}

@Service()
export class GearApi {
  private readonly http = inject(HttpClient);

  getAll(): Observable<GearItem[]> {
    return this.http.get<GearItem[]>(`${environment.apiUrl}/gear-items`);
  }
}

import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export type GearCondition = 'new' | 'very_good' | 'good' | 'fair';

export const CONDITION_LABELS: Record<GearCondition, string> = {
  new: 'New',
  very_good: 'Very good',
  good: 'Good',
  fair: 'Fair',
};

export interface Category {
  id: number;
  name: string;
}

export interface GearItem {
  id: number;
  brand: string;
  model: string;
  condition: GearCondition;
  photo_path: string | null;
  is_available: boolean;
  category: Category;
  owner: { id: number; name: string; city: string };
}

export interface NewGearItem {
  category_id: number;
  brand: string;
  model: string;
  condition: GearCondition;
  is_available: boolean;
}

@Service()
export class GearApi {
  private readonly http = inject(HttpClient);

  getAll(): Observable<GearItem[]> {
    return this.http.get<GearItem[]>(`${environment.apiUrl}/gear-items`);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${environment.apiUrl}/categories`);
  }

  create(item: NewGearItem): Observable<GearItem> {
    return this.http.post<GearItem>(`${environment.apiUrl}/gear-items`, item);
  }
}

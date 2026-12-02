import { Component, inject, OnInit, signal } from '@angular/core';
import { GearApi, GearCondition, GearItem } from '../../core/gear-api';

@Component({
  imports: [],
  selector: 'app-catalogue',
  styleUrl: './catalogue.scss',
  templateUrl: './catalogue.html',
})
export class Catalogue implements OnInit {
  private readonly gearApi = inject(GearApi);

  protected readonly items = signal<GearItem[]>([]);
  protected readonly loading = signal(true);
  protected readonly loadError = signal(false);

  protected readonly conditionLabels: Record<GearCondition, string> = {
    new: 'New',
    very_good: 'Very good',
    good: 'Good',
    fair: 'Fair',
  };

  ngOnInit(): void {
    this.gearApi.getAll().subscribe({
      next: (items) => {
        this.items.set(items);
        this.loading.set(false);
      },
      error: () => {
        this.loadError.set(true);
        this.loading.set(false);
      },
    });
  }
}

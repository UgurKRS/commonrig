import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Category, CONDITION_LABELS, GearApi, GearCondition } from '../../core/gear-api';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-add-gear',
  styleUrl: './add-gear.scss',
  templateUrl: './add-gear.html',
})
export class AddGear implements OnInit {
  private readonly gearApi = inject(GearApi);
  private readonly router = inject(Router);

  protected readonly categories = signal<Category[]>([]);
  protected readonly conditions = Object.entries(CONDITION_LABELS) as [GearCondition, string][];

  protected readonly form = new FormGroup({
    category_id: new FormControl<number | null>(null, { validators: [Validators.required] }),
    brand: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(60)] }),
    model: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(100)] }),
    condition: new FormControl<GearCondition>('good', { nonNullable: true }),
    is_available: new FormControl(true, { nonNullable: true }),
  });

  protected readonly sending = signal(false);
  protected readonly serverError = signal<string | null>(null);

  ngOnInit(): void {
    this.gearApi.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: () => this.serverError.set('The categories could not be loaded. Try again later.'),
    });
  }

  protected showError(field: 'category_id' | 'brand' | 'model'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.sending.set(true);
    this.serverError.set(null);
    const { category_id, ...rest } = this.form.getRawValue();

    this.gearApi.create({ category_id: category_id as number, ...rest }).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: (error: HttpErrorResponse) => {
        this.sending.set(false);
        this.serverError.set(
          error.status === 401
            ? 'Your session has expired. Log in again.'
            : 'The gear could not be saved. Check the fields and try again.',
        );
      },
    });
  }
}

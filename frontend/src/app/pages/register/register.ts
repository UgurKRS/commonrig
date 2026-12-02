import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/auth';

type Field = 'name' | 'email' | 'password' | 'city';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(255)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] }),
    city: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(100)] }),
  });

  // Los cuatro campos tienen el mismo marcado, así que el HTML los recorre
  protected readonly fields: { name: Field; label: string; type: string; autocomplete: string }[] = [
    { name: 'name', label: 'Name', type: 'text', autocomplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
    { name: 'password', label: 'Password', type: 'password', autocomplete: 'new-password' },
    { name: 'city', label: 'City', type: 'text', autocomplete: 'address-level2' },
  ];

  protected readonly sending = signal(false);
  protected readonly serverErrors = signal<Partial<Record<Field, string[]>>>({});
  protected readonly serverError = signal<string | null>(null);

  protected fieldError(field: Field): string | null {
    const control = this.form.controls[field];

    if (control.touched && control.invalid) {
      if (control.hasError('required')) {
        return 'This field is required.';
      }
      if (control.hasError('email')) {
        return 'Enter a valid email.';
      }
      if (control.hasError('minlength')) {
        return 'Use at least 8 characters.';
      }
      return 'This text is too long.';
    }

    return this.serverErrors()[field]?.[0] ?? null;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.sending.set(true);
    this.serverErrors.set({});
    this.serverError.set(null);

    this.auth.register(this.form.getRawValue()).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: (error: HttpErrorResponse) => {
        this.sending.set(false);
        if (error.status === 422) {
          this.serverErrors.set(error.error.errors ?? {});
        } else {
          this.serverError.set('The server is not responding. Try again later.');
        }
      },
    });
  }
}

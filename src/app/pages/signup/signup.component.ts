import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { passwordMatchValidator } from '../../shared/validators';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class SignupComponent {
  private fb = inject(FormBuilder);

  registrationForm: FormGroup;

  constructor() {
    this.registrationForm = this.fb.group(
      {
        name: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: passwordMatchValidator }
    );
  }

  get nameError(): string {
    const control = this.registrationForm.get('name');
    if (!control || !(control.dirty || control.touched) || control.valid) {
      return '';
    }
    if (control.hasError('required')) {
      return 'Name is required';
    }
    return '';
  }

  get emailError(): string {
    const control = this.registrationForm.get('email');
    if (!control || !(control.dirty || control.touched) || control.valid) {
      return '';
    }
    if (control.hasError('required')) {
      return 'Email is required';
    }
    if (control.hasError('email')) {
      return 'Valid email is required';
    }
    return '';
  }

  get passwordError(): string {
    const control = this.registrationForm.get('password');
    if (!control || !(control.dirty || control.touched) || control.valid) {
      return '';
    }
    if (control.hasError('required')) {
      return 'Password is required';
    }
    if (control.hasError('minlength')) {
      return 'Password must be at least 8 characters';
    }
    return '';
  }

  get confirmPasswordError(): string {
    const control = this.registrationForm.get('confirmPassword');
    if (!control || !(control.dirty || control.touched)) {
      return '';
    }
    if (control.hasError('required')) {
      return 'Please confirm your password';
    }
    if (this.registrationForm.hasError('passwordMismatch')) {
      return 'Passwords must match';
    }
    return '';
  }

  onSubmit(): void {
    if (this.registrationForm.valid) {
      const userData = {
        name: this.registrationForm.value.name,
        email: this.registrationForm.value.email,
        password: this.registrationForm.value.password,
      };
      alert('Registration successful!\n\n' + JSON.stringify(userData, null, 2));
    } else {
      Object.keys(this.registrationForm.controls).forEach(key => {
        this.registrationForm.get(key)?.markAsTouched();
      });
    }
  }
}

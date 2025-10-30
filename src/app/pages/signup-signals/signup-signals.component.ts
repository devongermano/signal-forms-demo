import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import {email, Field, form, minLength, required, validate, customError} from '@angular/forms/signals';
import {IUser} from '../../domain/user/IUser';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-signup-signals',
  templateUrl: './signup-signals.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Field, FormsModule, ReactiveFormsModule],
})
export class SignupSignalsComponent {

  protected readonly user = signal<IUser>({
    name: '',
    email: '',
    password: '',
    repeatPassword: ''
  })

  protected readonly signupForm = form(this.user, (path) => {
    required(path.name, { message: 'Name is required' })
    required(path.email , { message: 'Email is required' })
    email(path.email , { message: 'Email format is invalid' })
    required(path.password, { message: 'Password is required' })
    minLength(path.password, 8, { message: 'Password must be at least 8 characters long' })
    required(path.repeatPassword, { message: 'Please confirm your password' })

    validate(path.repeatPassword, (ctx) => {
      const password = ctx.valueOf(path.password);
      const repeatPassword = ctx.valueOf(path.repeatPassword);

      if (password && repeatPassword && password !== repeatPassword) {
        return customError({ message: 'Passwords do not match' });
      }

      return null;
    });
  });

  constructor() {}
}


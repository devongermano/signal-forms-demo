import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormFieldComponent} from './shared/form-field/form-field.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {InputComponent} from './shared/input/input.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormFieldComponent, FormsModule, InputComponent, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('signal-test');
}

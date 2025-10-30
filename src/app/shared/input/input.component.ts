import {ChangeDetectionStrategy, Component, forwardRef, input,} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {InputType} from '../types/input-type';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor {
  // Input properties
  id = input<string>(`input-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`);
  type = input<InputType>('text');
  placeholder = input<string>('');

  // Internal state
  value: string = '';
  isDisabled: boolean = false;

  // CVA CALLBACKS
  protected onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  // CVA IMPLEMENTATION
  writeValue(value: string): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }
}

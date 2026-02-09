import { Component, forwardRef } from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator,
  NG_VALIDATORS,
} from '@angular/forms';
import { debounce, debounceTime, Subject, tap } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-form-currency',
  template: `
    <input
      type="text"
      [value]="value"
      [disabled]="disabled"
      (input)="onInput($event)"
      (blur)="onBlur()"
      class="border"
    />
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: forwardRef(() => CustomFormCurrencyControl),
    },
    {
      provide: NG_VALIDATORS,
      multi: true,
      useExisting: forwardRef(() => CustomFormCurrencyControl),
    },
  ],
})
export class CustomFormCurrencyControl implements ControlValueAccessor, Validator {
  value = '';
  disabled = false;

  input$ = new Subject<string>();

  private onChange = (value: number | null) => {};
  private onTouched = () => {};

  private onValidatorChange = () => {};

  constructor() {
    this.input$
      .pipe(
        debounceTime(300),
        tap((value) => console.log(value)),
      )
      .subscribe((raw) => {
        const parsed = this.parse(raw);
        this.onChange(parsed);
        this.onValidatorChange();
      });
  }

  //   Angular asking if you are valid right now. Errors = invalid, null = valid
  validate(control: AbstractControl): ValidationErrors | null {
    const parsed = this.parse(this.value);
    if (parsed == null) return null;
    if (isNaN(parsed) || parsed < 0 || parsed > 99) {
      return { currencyInvalid: true };
    }
    return null;
  }
  registerOnValidatorChange?(fn: () => void): void {
    this.onValidatorChange = fn;
  }

  writeValue(value: number | null): void {
    this.value = value == null ? '' : this.format(value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: Event) {
    const raw = (event.target as HTMLInputElement).value;
    this.value = raw;
    this.input$.next(raw);
  }

  onBlur() {
    const digits = this.value.replace(/[^\d]/g, '');
    const value = digits ? Number(digits) : null;

    this.value = value == null ? '' : this.format(value);
    this.onTouched();
    this.onValidatorChange();
  }

  private format(value: number): string {
    return new Intl.NumberFormat('en-US').format(value);
  }
  private parse(value: string): number | null {
    const digits = value.replace(/[^\d]/g, '');
    return digits ? Number(digits) : null;
  }
}

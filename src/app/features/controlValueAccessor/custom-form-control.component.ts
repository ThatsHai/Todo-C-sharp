import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
// Hey Angular, this component knows how to behave like a form control.
@Component({
  selector: 'app-custom-input',
  standalone: true,
  template:
    '<input type="text" [value]="value" [disabled]="disabled" (input)="onInput($event)" (blur)="onTouched()" class="border"/>',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR, // NG_VALUE_ACCESSOR is a special Angular Forms token.
      // Represent: “All objects that know how to read/write values for form controls”
      useExisting: forwardRef(() => CustomFormControl), // “Use the already-created instance of this component”.
      // forwardRef() — why is this needed? => CustomFormControl is not defined yet. “I’ll tell you what this is later. Trust me.”
      multi: true, //NG_VALUE_ACCESSOR is a multi-token. "Multiple providers can exist under the same token."
    },
  ],
})
export class CustomFormControl implements ControlValueAccessor {
  value = '';
  disabled = false;
  onChange = (value: string) => {};
  onTouched = () => {};

  writeValue(value: any): void {
    this.value = value ?? '';
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.value = value;
    this.onChange(value);
  }
}

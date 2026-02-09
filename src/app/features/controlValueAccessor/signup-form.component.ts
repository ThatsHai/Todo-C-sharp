import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CustomFormControl } from './custom-form-control.component';
import { CustomFormCurrencyControl } from './custom-form-currency-control.component';
import { NgIf } from '@angular/common';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, CustomFormControl, CustomFormCurrencyControl, NgIf],
  selector: 'app-signup-form',
  templateUrl: './signup-form.component.html',
})
export class SignupForm {
  // Giả sử khúc này xài FormControl
  form = new FormGroup({
    name: new FormControl(''),
    password: new FormControl(''),
    currency: new FormControl<number | null>(null),
  });

  get currency() {
    return this.form.get('currency') as FormControl<number | null>;
  }
}

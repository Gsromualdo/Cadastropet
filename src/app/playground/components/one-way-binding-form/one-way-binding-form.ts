import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';


@Component({
  selector: 'app-one-way-binding-form',
  imports: [FormsModule],
  templateUrl: './one-way-binding-form.html',
})
export class OneWayBindingForm {
  racaDoCachorro = 'Maltês';

  onSubmit(form: NgForm) {
    console.log(form.value)
  }
}

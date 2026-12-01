import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-binding-form',
  imports: [FormsModule],
  templateUrl: './two-way-binding-form.html',
})
export class TwoWayBindingForm {
  nomeDoCachorro = 'Teddy';
  racaDoCachorro = 'Maltes';
  onInputChange(valorDigitado: string) {
    this.nomeDoCachorro = 'teddy 2';
  }

  update() {
    console.log(this.racaDoCachorro);
  }
}

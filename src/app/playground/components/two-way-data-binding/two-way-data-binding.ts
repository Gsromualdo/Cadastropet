import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-data-binding',
  imports: [FormsModule],
  templateUrl: './two-way-data-binding.html',
})
export class TwoWayDataBinding {
  petForm = {
    nome: '',
    raca: '',
  };

  onSubmit() {
    console.log(this.petForm);
  }
}

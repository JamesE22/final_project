// add-modal.component.ts
import { Component } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-modal',
  templateUrl: './add-modal.component.html',
  styleUrls: ['./add-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class AddModalComponent {
  title = '';
  ingredients = '';
  steps = '';

  constructor(private modalCtrl: ModalController) {}

  close() {
    this.modalCtrl.dismiss();
  }

  save() {
    const recipe = {
      title: this.title,
      ingredients: this.ingredients,
      steps: this.steps
    };
    this.modalCtrl.dismiss(recipe); // send data back to HomePage
  }
}

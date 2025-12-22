import { Component, Input } from '@angular/core';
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

  @Input() titleText: string = 'Add recipe';

  @Input() title: string = '';
  @Input() ingredients: string = '';
  @Input() steps: string = '';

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
    this.modalCtrl.dismiss(recipe);
  }
}

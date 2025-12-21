import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { add } from 'ionicons/icons';
import { AddModalComponent } from '../add-modal/add-modal.component';

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    CommonModule,
    IonicModule,
    AddModalComponent
  ]
})
export class HomePage {
  addIcon = add;
  recipes: any[] = [];

  hardCodedRecipes = [
    {
      title: 'Spaghetti Bolognese',
      ingredients: 'Spaghetti\nGround beef\nTomato sauce\nGarlic\nOnion',
      steps: '1. Boil pasta\n2. Cook beef\n3. Add sauce\n4. Serve'
    },
    {
      title: 'Pancakes',
      ingredients: 'Flour\nEggs\nMilk\nSugar\nButter',
      steps: '1. Mix\n2. Cook\n3. Flip\n4. Serve'
    },
    {
      title: 'Caesar Salad',
      ingredients: 'Lettuce\nChicken\nCroutons\nParmesan\nDressing',
      steps: '1. Grill chicken\n2. Toss salad\n3. Add dressing'
    }
  ];

  constructor(private router: Router, private modalCtrl: ModalController) {}

  ionViewWillEnter() {
    let stored = JSON.parse(localStorage.getItem('recipes') || '[]');
    if (stored.length === 0) {
      stored = [...this.hardCodedRecipes];
      localStorage.setItem('recipes', JSON.stringify(stored));
    }
    this.recipes = stored;
  }

  openRecipe(index: number) {
    this.router.navigate(['/recipe', index]);
  }

  async openAddModal() {
    const modal = await this.modalCtrl.create({
      component: AddModalComponent
    });

    await modal.present();

    // ✅ Corrected logic to get recipe from modal
    const result = await modal.onDidDismiss();
    if (result.data) {
      this.recipes.push(result.data); // add new recipe
      localStorage.setItem('recipes', JSON.stringify(this.recipes)); // save persistently
    }
  }
}

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { add, createOutline } from 'ionicons/icons';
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
  editIcon = createOutline;

  recipes: any[] = [];

  hardCodedRecipes = [
    {
      title: 'Spaghetti Bolognese',
      ingredients: 'Spaghetti\nGround beef\nTomato sauce\nGarlic\nOnion',
      steps: 'Boil pasta\nCook beef\nAdd sauce\nServe'
    },
    {
      title: 'Pancakes',
      ingredients: 'Flour\nEggs\nMilk\nSugar\nButter',
      steps: 'Mix\nCook\nFlip\nServe'
    },
    {
      title: 'Caesar Salad',
      ingredients: 'Lettuce\nChicken\nCroutons\nParmesan\nDressing',
      steps: 'Grill chicken\nToss salad\nAdd dressing'
    }
  ];

  constructor(
    private router: Router,
    private modalCtrl: ModalController
  ) {}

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
      component: AddModalComponent,
      componentProps: {
        titleText: 'Add Recipe',
        title: '',
        ingredients: '',
        steps: ''
      }
    });

    await modal.present();

    const result = await modal.onDidDismiss();
    if (result.data) {
      result.data.steps = this.cleanSteps(result.data.steps);
      this.recipes.push(result.data);
      localStorage.setItem('recipes', JSON.stringify(this.recipes));
    }
  }

  async openEditModal(recipe: any, index: number) {
    const modal = await this.modalCtrl.create({
      component: AddModalComponent,
      componentProps: {
        titleText: 'Edit Recipe',
        title: recipe.title,
        ingredients: recipe.ingredients,
        steps: recipe.steps
      }
    });

    await modal.present();

    const result = await modal.onDidDismiss();
    if (result.data) {
      result.data.steps = this.cleanSteps(result.data.steps);
      this.recipes[index] = result.data;
      localStorage.setItem('recipes', JSON.stringify(this.recipes));
    }
  }

  private cleanSteps(steps: string): string {
    return steps
      .split('\n')
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
      .join('\n');
  }
}

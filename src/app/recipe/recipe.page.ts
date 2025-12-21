import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonFab,
  IonFabButton,
  IonIcon,
  AlertController,
  ModalController,
  IonButton
} from '@ionic/angular/standalone';
import { trash, createOutline } from 'ionicons/icons';
import { AddModalComponent } from '../add-modal/add-modal.component';

@Component({
  standalone: true,
  selector: 'app-recipe',
  templateUrl: './recipe.page.html',
  styleUrls: ['./recipe.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonFab,
    IonFabButton,
    IonIcon,
    IonButton,
    AddModalComponent
  ]
})
export class RecipePage {
  public recipe: any;              // Recipe object
  public id: number = 0;           // Index in array
  public trashIcon = trash;        // Trash icon
  public editIcon = createOutline; // Pencil/edit icon

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private alertController: AlertController,
    private modalCtrl: ModalController
  ) {}

  ionViewWillEnter() {
    const storedRecipes = JSON.parse(localStorage.getItem('recipes') || '[]');
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.recipe = storedRecipes[this.id] || null;
  }

  // Delete with confirmation
  async delete() {
    if (!this.recipe) return;

    const alert = await this.alertController.create({
      header: 'Confirm Delete',
      message: `Are you sure you want to delete "${this.recipe.title}"?`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => this.confirmDelete()
        }
      ]
    });

    await alert.present();
  }

  private confirmDelete() {
    const storedRecipes = JSON.parse(localStorage.getItem('recipes') || '[]');
    storedRecipes.splice(this.id, 1);
    localStorage.setItem('recipes', JSON.stringify(storedRecipes));
    this.router.navigate(['/home']);
  }

  // Edit recipe using modal
  async edit() {
    if (!this.recipe) return;

    const modal = await this.modalCtrl.create({
      component: AddModalComponent,
      componentProps: {
        titleText: 'Edit Recipe',      // Dynamic modal header
        title: this.recipe.title,
        ingredients: this.recipe.ingredients,
        steps: this.recipe.steps
      }
    });

    await modal.present();

    const result = await modal.onDidDismiss();
    if (result.data) {
      const storedRecipes = JSON.parse(localStorage.getItem('recipes') || '[]');
      storedRecipes[this.id] = result.data;
      localStorage.setItem('recipes', JSON.stringify(storedRecipes));
      this.recipe = result.data; // Update page immediately
    }
  }
}

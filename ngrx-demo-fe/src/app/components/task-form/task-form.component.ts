import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import * as TaskActions from '../../store/tasks/task.actions';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule
  ],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent {
title = '';
  description = '';

  constructor(private store: Store) {}

  onSubmit() {
    if (this.title && this.description) {
      // Dispatchiamo l'action per aggiungere un task
      this.store.dispatch(TaskActions.addTask({
        task: {
          title: this.title,
          description: this.description,
          completed: false
        }
      }));
      
      // Reset del form
      this.title = '';
      this.description = '';
    }
  }
}

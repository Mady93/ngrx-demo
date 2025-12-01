import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Task } from '../../models/task.model';
import * as TaskActions from '../../store/tasks/task.actions';
import * as TaskSelectors from '../../store/tasks/task.selectors';
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {
  tasks$: Observable<Task[]>;
  completedTasks$: Observable<Task[]>;
  activeTasks$: Observable<Task[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  tasksCount$: Observable<number>;

  constructor(private store: Store) {
    // Sottoscriviamo ai selectors per ottenere i dati dallo store
    this.tasks$ = this.store.select(TaskSelectors.selectAllTasks);
    this.completedTasks$ = this.store.select(TaskSelectors.selectCompletedTasks);
    this.activeTasks$ = this.store.select(TaskSelectors.selectActiveTasks);
    this.loading$ = this.store.select(TaskSelectors.selectTasksLoading);
    this.error$ = this.store.select(TaskSelectors.selectTasksError);
    this.tasksCount$ = this.store.select(TaskSelectors.selectTasksCount);
  }

  ngOnInit() {
    // Dispatchiamo l'action per caricare i task
    this.store.dispatch(TaskActions.loadTasks());
  }

  toggleComplete(id: string) {
    this.store.dispatch(TaskActions.toggleTaskComplete({ id }));
  }

  deleteTask(id: string) {
    this.store.dispatch(TaskActions.deleteTask({ id }));
  }
}

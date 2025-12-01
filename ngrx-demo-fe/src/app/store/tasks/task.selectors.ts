import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TaskState } from './task.reducer';

// Seleziona lo state dei task
export const selectTaskState = createFeatureSelector<TaskState>('tasks');

// Seleziona tutti i task
export const selectAllTasks = createSelector(
  selectTaskState,
  (state) => state.tasks
);

// Seleziona task completati
export const selectCompletedTasks = createSelector(
  selectAllTasks,
  (tasks) => tasks.filter(task => task.completed)
);

// Seleziona task non completati
export const selectActiveTasks = createSelector(
  selectAllTasks,
  (tasks) => tasks.filter(task => !task.completed)
);

// Seleziona loading state
export const selectTasksLoading = createSelector(
  selectTaskState,
  (state) => state.loading
);

// Seleziona errore
export const selectTasksError = createSelector(
  selectTaskState,
  (state) => state.error
);

// Conta totale task
export const selectTasksCount = createSelector(
  selectAllTasks,
  (tasks) => tasks.length
);

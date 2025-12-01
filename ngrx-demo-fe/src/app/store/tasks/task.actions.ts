import { createAction, props } from '@ngrx/store';
import { Task } from '../../models/task.model';

// Azioni per caricare i task
export const loadTasks = createAction('[Task List] Load Tasks');
export const loadTasksSuccess = createAction(
  '[Task API] Load Tasks Success',
  props<{ tasks: Task[] }>()
);
export const loadTasksFailure = createAction(
  '[Task API] Load Tasks Failure',
  props<{ error: string }>()
);

// Azioni per aggiungere un task
export const addTask = createAction(
  '[Task Form] Add Task',
  props<{ task: Omit<Task, 'id' | 'createdAt'> }>()
);
export const addTaskSuccess = createAction(
  '[Task API] Add Task Success',
  props<{ task: Task }>()
);

// Azioni per aggiornare un task
export const updateTask = createAction(
  '[Task List] Update Task',
  props<{ task: Task }>()
);

// Azioni per eliminare un task
export const deleteTask = createAction(
  '[Task List] Delete Task',
  props<{ id: string }>()
);

// Azioni per toggle completato
export const toggleTaskComplete = createAction(
  '[Task List] Toggle Task Complete',
  props<{ id: string }>()
);
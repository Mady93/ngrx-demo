import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError, delay } from 'rxjs/operators';
import * as TaskActions from './task.actions';
import { Task } from '../../models/task.model';

// Effect per caricare i task
export const loadTasks$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(TaskActions.loadTasks),
      delay(500),
      mergeMap(() => {
        const mockTasks: Task[] = [
          {
            id: '1',
            title: 'Studiare NgRx',
            description: 'Comprendere Store, Actions, Reducers',
            completed: false,
            createdAt: new Date()
          },
          {
            id: '2',
            title: 'Creare progetto demo',
            description: 'Implementare un esempio pratico',
            completed: true,
            createdAt: new Date()
          }
        ];
        
        return of(TaskActions.loadTasksSuccess({ tasks: mockTasks }));
      }),
      catchError(error => 
        of(TaskActions.loadTasksFailure({ error: error.message }))
      )
    ),
  { functional: true }
);

// Effect per aggiungere un task
export const addTask$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(TaskActions.addTask),
      delay(300),
      map(action => {
        const newTask: Task = {
          id: Date.now().toString(),
          ...action.task,
          createdAt: new Date()
        };
        return TaskActions.addTaskSuccess({ task: newTask });
      })
    ),
  { functional: true }
);
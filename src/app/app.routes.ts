import { Routes } from '@angular/router';
import { TasksList } from './components/tasks-list/tasks-list';
import { AddTask } from './components/add-task/add-task';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  { path: 'tasks', component: TasksList, title: 'Task Manager Lite - Tasks' },
  { path: 'add-task', component: AddTask, title: 'Task Manager Lite - Add Task' },
  { path: '**', redirectTo: 'tasks' }
];

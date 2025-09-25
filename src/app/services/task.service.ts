import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task, TaskStatus } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private _tasks = new BehaviorSubject<Task[]>([]);
  readonly tasks$ = this._tasks.asObservable();

  addTask(title: string, status: TaskStatus, description?: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      status
    };
    this._tasks.next([newTask, ...this._tasks.value]);

  }
}

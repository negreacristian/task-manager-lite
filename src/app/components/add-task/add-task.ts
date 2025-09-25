import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskStatus } from '../../models/task';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-task.html'
})
export class AddTask {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private taskService = inject(TaskService);

  form = this.fb.group({
    title: ['', Validators.required],
    description: [''],
    status: ['pending' as TaskStatus, Validators.required]
  });

  submit() {
    if (this.form.invalid) return;
    const { title, description, status } = this.form.value;
    this.taskService.addTask(title!, status!, description || undefined);
    this.router.navigate(['/tasks']);
  }
}

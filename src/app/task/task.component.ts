import { Component } from '@angular/core';

import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent {

  taskName = '';
  tasks: any[] = [];

  constructor(private taskService: TaskService) {
    this.tasks = this.taskService.getTasks();
  }

  addTask() {
  if (this.taskName.trim()) {
    this.tasks.push({
      name: this.taskName,   // MUST match {{ task.name }} in HTML
      completed: false
    });
    this.taskName = '';      // Clear the input field
  }
  }

  deleteTask(i: number) {
    this.taskService.deleteTask(i);
  }

  toggleTask(i: number) {
    this.taskService.toggleTask(i);
  }

}

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  tasks = [
    { title: "Learn Angular", completed: false },
    { title: "Build SPA", completed: false }
  ];

  getTasks() {
    return this.tasks;
  }

  addTask(title: string) {
    this.tasks.push({ title, completed: false });
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }

  toggleTask(index: number) {
    this.tasks[index].completed = !this.tasks[index].completed;
  }

}

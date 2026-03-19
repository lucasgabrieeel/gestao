import { Injectable } from '@angular/core';
import { task } from './models/task';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  constructor() {

  }

  private tasks: Array<task> = [];

  getTasks(): Array<task> {

    this.tasks = this.getFromLocalStorage();

    return this.tasks;
  }

  getById(id: number): task | undefined {
    const task = this.tasks.find(c => c.id === id);

    return task;
  }

  addTask(task: task){
    this.tasks.push(task);

    this.saveToLocalStorage();
  }

  updateTask(task: task) {
    this.saveToLocalStorage();   
  }

  removeTask(task: task) {
    const index = this.tasks.indexOf(task);

    if (index !== -1){
      //achou
      this.tasks.splice(index, 1);
    }
  }

  public saveToLocalStorage() {
    const tasksJSON = JSON.stringify(this.tasks);

    localStorage.setItem('tasks', tasksJSON)
  }

  private getFromLocalStorage(): Array<task>{
    const tasksJSON = localStorage.getItem('tasks');

    if (!tasksJSON) {
      return new Array<task>();
    }

    return JSON.parse(tasksJSON);
  }

}

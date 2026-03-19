import { Routes } from '@angular/router';
import { TaskList } from './task-list/task-list';
import { TaskDetail } from './task-detail/task-detail';

export const routes: Routes = [
    {path: 'taskList', title: 'Lista de Tarefas', component: TaskList},
    {path: 'taskDetail/:id', title: 'Detalhes da Tarefa', component: TaskDetail},
    {path: '', redirectTo: 'taskList', pathMatch: 'full'}
];

import { Component } from '@angular/core';

@Component({
  selector: 'app-create-task',
  imports: [],
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.css',
})
export class CreateTaskComponent {
  onSubmit(event: Event) {
    event.preventDefault();
    console.log('Form submitted');
  }
  onCreateTaskButtonClicked() {
    const taskName: HTMLInputElement = document.getElementById(
      'taskName',
    ) as HTMLInputElement;
    const taskDueDate: HTMLInputElement = document.getElementById(
      'taskDueDate',
    ) as HTMLInputElement;
    const taskSummary: HTMLInputElement = document.getElementById(
      'taskSummary',
    ) as HTMLInputElement;

    console.log(taskName.value, taskDueDate.value, taskSummary.value);
  }
}

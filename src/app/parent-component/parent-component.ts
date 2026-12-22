
import { Component } from '@angular/core';
import { ChildComponent } from '../child-component/child-component';

@Component({
  selector: 'app-parent-component',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent-component.html',
  styleUrl: './parent-component.css'
})

export class ParentComponent {

  studentDetails = {
    firstname: 'Mule',
    middlename: 'Manasa',
    lastname: 'Reddy',
    roll: '23-12F7',
    skills: ['Python', 'Java', 'JS', 'TS', 'Angular']
  };

  Projects = {
    python: 'Fake News Detection'
  };

  message: string = '';

  receiveData(data: string) {
    this.message = data;
  }
}

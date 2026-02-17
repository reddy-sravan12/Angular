import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-employee-details',
  template: `<div>
  <ul *ngFor="let employee of employees; index as i">
  <li>{{i}} {{employee.name}}</li>
    
  </ul>
  </div>`,
  styleUrls: ['./employee-details.component.css']
})
export class EmployeeDetailsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

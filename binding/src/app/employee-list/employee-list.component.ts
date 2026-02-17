import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { User } from '../employee';

@Component({
  selector: 'app-employee-list',
  template: `<div>
  <ul *ngFor="let employee of employees">
    <li>{{employee.name}}</li>
  </ul>
  </div>`,
  styles: ['']
})
export class EmployeeListComponent implements OnInit {
  public employees:User[]=[];

  constructor(private employeeService:EmployeeService) { }

  ngOnInit() {
    this.employeeService.getEmployees().subscribe(
      data => this.employees = data
    )
  }

}

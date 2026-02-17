import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from './employee';
import { Observable } from 'rxjs';

@Injectable()
export class EmployeeService {

  private _url:string='/assets/data/employees.json';

  constructor(private http:HttpClient) { }

  getEmployees():Observable<User[]>{
    return this.http.get<User[]>(this._url);
  }

}

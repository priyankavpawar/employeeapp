// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { Employeesd  } from './employeesd';


// @Injectable({
//   providedIn: 'root'
// })
// export class Employee {  
  
//   private apiUrl = 'http://localhost:3000/api/employees';

// constructor(private http: HttpClient) {}

// getAll(): Observable<Employeesd[]> {
//   return this.http.get<Employeesd []>(this.apiUrl);
// }

// get(id: number): Observable<Employeesd > {
//   return this.http.get<Employeesd >(`${this.apiUrl}/${id}`);
// }

// create(emp: Employeesd ): Observable<any> {
//   return this.http.post(this.apiUrl, emp);
// }

// update(id: number, emp: Employeesd ): Observable<any> {
//   return this.http.put(`${this.apiUrl}/${id}`, emp);
// }

// delete(id: number): Observable<any> {
//   return this.http.delete(`${this.apiUrl}/${id}`);
// }
// }
  
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmployeeModel } from '../models/employee';

@Injectable({ providedIn: 'root' })
export class Employee {
  private apiUrl = 'http://localhost:3000/api/employees';  // ✅ your backend

  constructor(private http: HttpClient) {}

  getAll(): Observable<EmployeeModel[]> {
    return this.http.get<EmployeeModel[]>(this.apiUrl);
  }

  getById(id: number): Observable<EmployeeModel> {
    return this.http.get<EmployeeModel>(`${this.apiUrl}/${id}`);
  }

  create(emp: EmployeeModel): Observable<EmployeeModel> {
    return this.http.post<EmployeeModel>(this.apiUrl, emp);
  }

  update(id: number, emp: EmployeeModel): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, emp);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}



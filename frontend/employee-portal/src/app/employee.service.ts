import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, retry } from 'rxjs';
import { Employee } from './employee.model';

export interface DepartmentOption {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = 'http://localhost:5123/api/employees';
  private readonly departmentsUrl = 'http://localhost:5123/api/departments';

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiBaseUrl).pipe(
      retry({ count: 2, delay: 1000 })
    );
  }

  getEmployee(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiBaseUrl}/${id}`).pipe(
      retry({ count: 2, delay: 1000 })
    );
  }

  createEmployee(employee: Partial<Employee>): Observable<Employee> {
    return this.http.post<Employee>(this.apiBaseUrl, employee);
  }

  updateEmployee(id: number, employee: Partial<Employee>): Observable<void> {
    return this.http.put<void>(`${this.apiBaseUrl}/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiBaseUrl}/${id}`);
  }

  getDepartments(): Observable<DepartmentOption[]> {
    return this.http.get<DepartmentOption[]>(this.departmentsUrl);
  }

  getDepartment(id: number): Observable<DepartmentOption> {
    return this.http.get<DepartmentOption>(`${this.departmentsUrl}/${id}`);
  }

  createDepartment(department: { name: string }): Observable<DepartmentOption> {
    return this.http.post<DepartmentOption>(this.departmentsUrl, department);
  }

  updateDepartment(id: number, department: { name: string }): Observable<void> {
    return this.http.put<void>(`${this.departmentsUrl}/${id}`, department);
  }

  deleteDepartment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.departmentsUrl}/${id}`);
  }
}
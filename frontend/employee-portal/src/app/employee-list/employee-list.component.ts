import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee.model';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  loading = false;
  errorMessage = '';

  constructor(private readonly employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getEmployees().subscribe({
      next: (employees) => {
        this.employees = employees;
        this.loading = false;
      },
      error: () => {
        this.employees = [];
        this.loading = false;
        this.errorMessage = 'Failed to load employees.';
      }
    });
  }

  trackByEmployeeId(_: number, employee: Employee): number {
    return employee.id;
  }
}

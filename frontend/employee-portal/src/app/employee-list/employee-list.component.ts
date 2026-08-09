import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Employee } from '../employee.model';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  pendingDeleteEmployee: Employee | null = null;
  deleting = false;

  constructor(
    private readonly employeeService: EmployeeService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    this.employeeService.getEmployees().subscribe({
      next: (employees) => {
        this.employees = employees;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error fetching employees:', err);
        this.employees = [];
        this.loading = false;
        this.errorMessage = 'Failed to load employees. Please check that the ASP.NET Core backend is running.';
        this.cdr.markForCheck();
      }
    });
  }

  confirmDelete(employee: Employee): void {
    this.pendingDeleteEmployee = employee;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.markForCheck();
  }

  cancelDelete(): void {
    this.pendingDeleteEmployee = null;
    this.cdr.markForCheck();
  }

  executeDelete(): void {
    if (!this.pendingDeleteEmployee) return;

    const targetEmployee = this.pendingDeleteEmployee;
    this.deleting = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.markForCheck();

    this.employeeService.deleteEmployee(targetEmployee.id).subscribe({
      next: () => {
        this.deleting = false;
        this.pendingDeleteEmployee = null;
        this.successMessage = `Employee "${targetEmployee.name}" was successfully deleted.`;
        this.loadEmployees();
      },
      error: (err) => {
        console.error('Error deleting employee:', err);
        this.deleting = false;
        this.pendingDeleteEmployee = null;

        if (err.status === 409) {
          this.errorMessage = err.error?.message || 'Unable to delete this employee because they are referenced by related records.';
        } else if (err.status === 404) {
          this.errorMessage = err.error?.message || `Employee with ID ${targetEmployee.id} not found.`;
        } else {
          this.errorMessage = err.error?.message || 'An error occurred while deleting the employee.';
        }
        this.cdr.markForCheck();
      }
    });
  }

  dismissSuccess(): void {
    this.successMessage = '';
    this.cdr.markForCheck();
  }

  trackByEmployeeId(_: number, employee: Employee): number {
    return employee.id;
  }
}

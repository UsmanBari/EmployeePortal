import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentOption, EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent implements OnInit {
  employeeForm!: FormGroup;
  isEditMode = false;
  employeeId: number | null = null;
  departments: DepartmentOption[] = [
    { id: 1, name: 'HR' },
    { id: 2, name: 'IT' },
    { id: 3, name: 'Finance' },
    { id: 4, name: 'Marketing' }
  ];
  loading = false;
  submitting = false;
  errorMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly employeeService: EmployeeService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadDepartments();
    this.checkEditMode();
  }

  private initForm(): void {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      salary: [null, [Validators.required, Validators.min(0.01)]],
      departmentId: ['', [Validators.required]]
    });
  }

  private loadDepartments(): void {
    this.employeeService.getDepartments().subscribe({
      next: (depts) => {
        if (depts && depts.length > 0) {
          this.departments = depts;
          this.cdr.markForCheck();
        }
      },
      error: (err) => {
        console.warn('Could not load departments from API, using default list.', err);
      }
    });
  }

  private checkEditMode(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.employeeId = Number(idParam);
      this.loading = true;
      this.cdr.markForCheck();

      this.employeeService.getEmployee(this.employeeId).subscribe({
        next: (emp) => {
          this.employeeForm.patchValue({
            name: emp.name,
            email: emp.email,
            salary: emp.salary,
            departmentId: emp.departmentId
          });
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage = 'Failed to load employee details.';
          this.loading = false;
          this.cdr.markForCheck();
        }
      });
    }
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    const payload = {
      name: this.employeeForm.value.name,
      email: this.employeeForm.value.email,
      salary: Number(this.employeeForm.value.salary),
      departmentId: Number(this.employeeForm.value.departmentId)
    };

    if (this.isEditMode && this.employeeId) {
      this.employeeService.updateEmployee(this.employeeId, payload).subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigate(['/employees']);
        },
        error: () => {
          this.errorMessage = 'Failed to update employee. Please try again.';
          this.submitting = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.employeeService.createEmployee(payload).subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigate(['/employees']);
        },
        error: () => {
          this.errorMessage = 'Failed to add employee. Please try again.';
          this.submitting = false;
          this.cdr.markForCheck();
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }
}

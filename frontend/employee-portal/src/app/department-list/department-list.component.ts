import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DepartmentOption, EmployeeService } from '../employee.service';

@Component({
  selector: 'app-department-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './department-list.component.html',
  styleUrl: './department-list.component.css'
})
export class DepartmentListComponent implements OnInit {
  departments: DepartmentOption[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';

  // Add / Edit Modal State
  showFormModal = false;
  isEditMode = false;
  editingDepartmentId: number | null = null;
  departmentForm!: FormGroup;
  submitting = false;
  formErrorMessage = '';

  // Delete Modal State
  pendingDeleteDepartment: DepartmentOption | null = null;
  deleting = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly employeeService: EmployeeService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadDepartments();
  }

  private initForm(): void {
    this.departmentForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern(/^(?!\s*$).+/)]]
    });
  }

  loadDepartments(): void {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    this.employeeService.getDepartments().subscribe({
      next: (depts) => {
        this.departments = depts;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error fetching departments:', err);
        this.departments = [];
        this.loading = false;
        this.errorMessage = 'Failed to load departments. Please check that the ASP.NET Core backend is running.';
        this.cdr.markForCheck();
      }
    });
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.editingDepartmentId = null;
    this.formErrorMessage = '';
    this.departmentForm.reset({ name: '' });
    this.showFormModal = true;
    this.cdr.markForCheck();
  }

  openEditModal(department: DepartmentOption): void {
    this.isEditMode = true;
    this.editingDepartmentId = department.id;
    this.formErrorMessage = '';
    this.departmentForm.patchValue({ name: department.name });
    this.showFormModal = true;
    this.cdr.markForCheck();
  }

  closeFormModal(): void {
    if (this.submitting) return;
    this.showFormModal = false;
    this.formErrorMessage = '';
    this.cdr.markForCheck();
  }

  saveDepartment(): void {
    if (this.departmentForm.invalid) {
      this.departmentForm.markAllAsTouched();
      return;
    }

    const trimmedName = this.departmentForm.value.name?.trim();
    if (!trimmedName) {
      this.formErrorMessage = 'Department name cannot be empty or blank.';
      this.cdr.markForCheck();
      return;
    }

    this.submitting = true;
    this.formErrorMessage = '';
    this.cdr.markForCheck();

    const payload = { name: trimmedName };

    if (this.isEditMode && this.editingDepartmentId !== null) {
      this.employeeService.updateDepartment(this.editingDepartmentId, payload).subscribe({
        next: () => {
          this.submitting = false;
          this.showFormModal = false;
          this.successMessage = `Department "${trimmedName}" updated successfully.`;
          this.loadDepartments();
        },
        error: (err) => {
          console.error('Error updating department:', err);
          this.submitting = false;
          this.formErrorMessage = err.error?.message || 'Failed to update department. Please try again.';
          this.cdr.markForCheck();
        }
      });
    } else {
      this.employeeService.createDepartment(payload).subscribe({
        next: (createdDept) => {
          this.submitting = false;
          this.showFormModal = false;
          this.successMessage = `Department "${createdDept.name}" created successfully.`;
          this.loadDepartments();
        },
        error: (err) => {
          console.error('Error creating department:', err);
          this.submitting = false;
          this.formErrorMessage = err.error?.message || 'Failed to create department. Please try again.';
          this.cdr.markForCheck();
        }
      });
    }
  }

  confirmDelete(department: DepartmentOption): void {
    this.pendingDeleteDepartment = department;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.markForCheck();
  }

  cancelDelete(): void {
    this.pendingDeleteDepartment = null;
    this.cdr.markForCheck();
  }

  executeDelete(): void {
    if (!this.pendingDeleteDepartment) return;

    const targetDepartment = this.pendingDeleteDepartment;
    this.deleting = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.markForCheck();

    this.employeeService.deleteDepartment(targetDepartment.id).subscribe({
      next: () => {
        this.deleting = false;
        this.pendingDeleteDepartment = null;
        this.successMessage = `Department "${targetDepartment.name}" was successfully deleted.`;
        this.loadDepartments();
      },
      error: (err) => {
        console.error('Error deleting department:', err);
        this.deleting = false;
        this.pendingDeleteDepartment = null;

        if (err.status === 409) {
          this.errorMessage = err.error?.message || 'Unable to delete this department because employees are still assigned to it.';
        } else if (err.status === 404) {
          this.errorMessage = err.error?.message || `Department with ID ${targetDepartment.id} not found.`;
        } else {
          this.errorMessage = err.error?.message || 'An error occurred while deleting the department.';
        }
        this.cdr.markForCheck();
      }
    });
  }

  dismissSuccess(): void {
    this.successMessage = '';
    this.cdr.markForCheck();
  }

  trackByDeptId(_: number, department: DepartmentOption): number {
    return department.id;
  }
}
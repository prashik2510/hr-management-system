import { CommonModule } from '@angular/common';
import { Component, inject, signal} from '@angular/core';
import { Employee } from '../../services/employee';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  private fb = inject(FormBuilder);
  private empService = inject(Employee);

  employees = signal<any[]>([]);
  selectedEmployeeID = signal<number | null>(null);
  employeeForm = this.fb.group({
    name: [''],
    email: [''],
    role: [''],
    department: [''],
  });

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.empService.getEmployees().subscribe((data: any) => {
      this.employees.set(data);
    });
  }

  saveEmployee() {
    if (this.selectedEmployeeID() === null) {
      // Add
      this.empService.addEmployee(this.employeeForm.value).subscribe(() => {
        this.employeeForm.reset();
        this.loadEmployees();
      })
    }else {
      // edit
      this.empService.updateEmployee(
        this.selectedEmployeeID()!, 
        this.employeeForm.value).subscribe(() => {
        this.cancelEdit();
        this.loadEmployees();
      })
    }
  }

  cancelEdit() {
    this.selectedEmployeeID.set(null);
    this.employeeForm.reset();
  }

  editEmployee(emp: any) {
    this.selectedEmployeeID.set(emp.id);

    this.employeeForm.setValue({
      name: emp.name,
      email: emp.email,
      role: emp.role,
      department: emp.department
    })
  }

  deleteEmployee(id: number) {
    this.empService.deleteEmployee(id).subscribe(() => {
      this.loadEmployees();
    })
  }
}

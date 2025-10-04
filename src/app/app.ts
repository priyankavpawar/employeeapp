// import { Component, signal ,OnInit  } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { Employeesd  } from './employeesd';
// import { Employee } from './services/employee';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';



// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet , CommonModule, FormsModule],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App implements OnInit  {
//   protected readonly title = signal('employee-app');

//   employees: Employeesd[] = [];
//   selectedEmp: Employeesd = { first_name: '', last_name: '', email: '', phone: '' };
//   isEditMode = false;

//   constructor(private empService: Employee) {}

//   ngOnInit(): void {
//     this.loadEmployees();
//   }

//   loadEmployees(): void {
//     this.empService.getAll().subscribe(data => {
//       this.employees = data;
//     });
//   }

//   onSelect(emp: Employee): void {
//     this.selectedEmp = { ...emp };
//     this.isEditMode = true;
//   }

//   onNew(): void {
//     this.selectedEmp = { first_name: '', last_name: '', email: '', phone: '' };
//     this.isEditMode = false;
//   }

//   onSave(): void {
//     if (this.isEditMode && this.selectedEmp.id) {
//       this.empService.update(this.selectedEmp.id, this.selectedEmp).subscribe(() => {
//         this.loadEmployees();
//       });
//     } else {
//       this.empService.create(this.selectedEmp).subscribe(() => {
//         this.loadEmployees();
//       });
//     }
//     this.onNew();
//   }

//   onDelete(emp: Employee): void {
//     if (!emp.id) return;
//     if (confirm('Are you sure to delete?')) {
//       this.empService.delete(emp.id).subscribe(() => {
//         this.loadEmployees();
//       });
//     }
//   }
// }

import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EmployeeModel } from './models/employee';

import { Employee} from './services/employee';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']   // plural
  // <-- styleUrls (plural), not styleUrl
})
export class App implements OnInit {
  protected readonly title = signal('employee-app');

  employees: EmployeeModel[] = [];
  selectedEmp: EmployeeModel = { first_name: '', last_name: '', email: '', phone: '' };
  isEditMode = false;

  constructor(private empService: Employee) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.employees = [
      { id: 1, first_name: 'John', last_name: 'Doe', email: 'john@example.com', phone: '12345' },
      { id: 2, first_name: 'Jane', last_name: 'Smith', email: 'jane@example.com', phone: '67890' }
    ];
  }

  // loadEmployees(): void {
  //   this.empService.getAll().subscribe(data => {
  //     this.employees = data;
  //   });
  // }

  loadEmployees(): void {
    this.empService.getAll().subscribe({
      next: data => {
        console.log('API Data:', data);
        this.employees = data;
      },
      error: err => console.error('API Error:', err)
    });
  }
  

  onSelect(emp: EmployeeModel): void {
    this.selectedEmp = { ...emp };
    this.isEditMode = true;
  }

  onNew(): void {
    this.selectedEmp = { first_name: '', last_name: '', email: '', phone: '' };
    this.isEditMode = false;
  }

  onSave(): void {
    if (this.isEditMode && this.selectedEmp.id) {
      this.empService.update(this.selectedEmp.id, this.selectedEmp).subscribe(() => {
        this.loadEmployees();
      });
    } else {
      this.empService.create(this.selectedEmp).subscribe(() => {
        this.loadEmployees();
      });
    }
    this.onNew();
  }

  // loadEmployees1(): void {
  //   this.empService.getAll1().subscribe({
  //     next: data => {
  //       console.log('API Response:', data);
  //       this.employees = data;
  //     },
  //     error: err => {
  //       console.error('API Error:', err);
  //     }
  //   });
  // }
  

  onDelete(emp: EmployeeModel): void {
    if (!emp.id) return;
    if (confirm('Are you sure to delete?')) {
      this.empService.delete(emp.id).subscribe(() => {
        this.loadEmployees();
      });
    }
  }
}


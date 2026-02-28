import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DatePipe } from '@angular/common';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  imports: [MatTableModule, MatButtonModule, MatIconModule, RouterLink, DatePipe],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  private studentService = inject(StudentService);

  // Expose the signal from the service to the template
  students = this.studentService.students;

  displayedColumns: string[] = ['name', 'email', 'department', 'enrollmentDate', 'actions'];

  deleteStudent(id: string): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id);
    }
  }
}

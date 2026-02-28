import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    RouterLink
  ],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm implements OnInit {
  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  studentForm: FormGroup;
  isEditMode = false;
  studentId: string | null = null;

  constructor() {
    this.studentForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      enrollmentDate: [new Date(), Validators.required],
    });
  }

  ngOnInit(): void {
    this.studentId = this.route.snapshot.paramMap.get('id');

    if (this.studentId) {
      this.isEditMode = true;
      const student = this.studentService.getStudentById(this.studentId);

      if (student) {
        this.studentForm.patchValue({
          firstName: student.firstName,
          lastName: student.lastName,
          email: student.email,
          department: student.department,
          enrollmentDate: new Date(student.enrollmentDate)
        });
      } else {
        // Handle invalid ID
        this.router.navigate(['/students']);
      }
    }
  }

  onSubmit(): void {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;

      const studentData = {
        ...formValue,
        enrollmentDate: formValue.enrollmentDate.toISOString()
      };

      if (this.isEditMode && this.studentId) {
        this.studentService.updateStudent({
          id: this.studentId,
          ...studentData
        });
      } else {
        this.studentService.addStudent(studentData);
      }

      this.router.navigate(['/students']);
    } else {
      // Mark all fields as touched to trigger validation messages
      Object.keys(this.studentForm.controls).forEach(key => {
        const control = this.studentForm.get(key);
        control?.markAsTouched();
      });
    }
  }
}

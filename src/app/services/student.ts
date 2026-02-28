import { Injectable, signal } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private readonly STORAGE_KEY = 'students_data';

  // Using Angular Signals for reactive state management
  private studentsSignal = signal<Student[]>(this.loadFromStorage());

  // Expose the signal as readonly for components to consume
  readonly students = this.studentsSignal.asReadonly();

  constructor() { }

  private loadFromStorage(): Student[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage(students: Student[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(students));
    // Update the signal whenever storage changes
    this.studentsSignal.set(students);
  }

  getStudents(): Student[] {
    return this.studentsSignal();
  }

  getStudentById(id: string): Student | undefined {
    return this.studentsSignal().find(s => s.id === id);
  }

  addStudent(student: Omit<Student, 'id'>): void {
    const newStudent: Student = {
      ...student,
      id: crypto.randomUUID() // Generate a unique ID
    };

    const currentStudents = this.studentsSignal();
    this.saveToStorage([...currentStudents, newStudent]);
  }

  updateStudent(updatedStudent: Student): void {
    const currentStudents = this.studentsSignal();
    const index = currentStudents.findIndex(s => s.id === updatedStudent.id);

    if (index !== -1) {
      const newStudents = [...currentStudents];
      newStudents[index] = updatedStudent;
      this.saveToStorage(newStudents);
    }
  }

  deleteStudent(id: string): void {
    const currentStudents = this.studentsSignal();
    const newStudents = currentStudents.filter(s => s.id !== id);
    this.saveToStorage(newStudents);
  }
}

import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import {
  Observable,
  catchError,
  throwError
} from 'rxjs';

import { StudentInfo } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentApiService {

  private apiUrl = '/api/students';

  constructor(private http: HttpClient) {

  }

  getStudents(): Observable<StudentInfo[]> {

    return this.http
      .get<StudentInfo[]>(this.apiUrl)
      .pipe(catchError(this.handleError));

  }

  getStudentById(id: number): Observable<StudentInfo> {

    return this.http
      .get<StudentInfo>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));

  }

  addStudent(student: StudentInfo): Observable<StudentInfo> {

    return this.http
      .post<StudentInfo>(this.apiUrl, student)
      .pipe(catchError(this.handleError));

  }

  updateStudent(
    id: number,
    student: StudentInfo
  ): Observable<StudentInfo> {

    return this.http
      .put<StudentInfo>(`${this.apiUrl}/${id}`, student)
      .pipe(catchError(this.handleError));

  }

  deleteStudent(id: number): Observable<string> {

    return this.http
      .delete(`${this.apiUrl}/${id}`, {
        responseType: 'text'
      })
      .pipe(catchError(this.handleError));

  }

  private handleError(
    error: HttpErrorResponse
  ): Observable<never> {

    let message = 'An unexpected error occurred.';

    if (error.status === 0 || error.status === 502 ||
        error.status === 503 || error.status === 504) {

      message =
        'Unable to connect to Student Service. Check the backend.';

    } else if (error.status === 404) {

      message = 'Student record or API endpoint not found.';

    } else if (error.status === 400) {

      message = 'Invalid student information.';

    } else if (error.status === 409) {

      message = 'Student ID already exists.';

    } else if (error.status === 500) {

      message = 'Internal server error. Check Spring Boot logs.';

    }

    if (error.error?.message &&
        typeof error.error.message === 'string') {

      message = error.error.message;

    }

    console.error('REST API Error:', error);

    return throwError(() => new Error(message));

  }

}
package com.wipro.student.exception;

// Thrown when a student with the same email already exists
public class DuplicateStudentException extends RuntimeException {

    public DuplicateStudentException(String message) {
        super(message);
    }
}
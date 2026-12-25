package com.wipro.student.exception;

// Thrown when we look for a student id that does not exist
public class StudentNotFoundException extends RuntimeException {

    public StudentNotFoundException(String message) {
        super(message);
    }
}
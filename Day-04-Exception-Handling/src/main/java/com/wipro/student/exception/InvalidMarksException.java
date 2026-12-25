package com.wipro.student.exception;

// Thrown when marks are outside 0 - 100
public class InvalidMarksException extends RuntimeException {

    public InvalidMarksException(String message) {
        super(message);
    }
}
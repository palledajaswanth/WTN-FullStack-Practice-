package com.wipro.student.common;

// Thrown by any module when an id does not exist
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
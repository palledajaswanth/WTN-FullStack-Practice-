package com.wipro.student.exception;

import java.time.LocalDateTime;

// The JSON shape we send back whenever something goes wrong
public class ErrorResponse {

    private LocalDateTime timestamp = LocalDateTime.now();
    private int status;
    private String error;
    private Object message;   // a text message, or a map of field errors

    public ErrorResponse(int status, String error, Object message) {
        this.status = status;
        this.error = error;
        this.message = message;
    }

    public LocalDateTime getTimestamp() { return timestamp; }
    public int getStatus() { return status; }
    public String getError() { return error; }
    public Object getMessage() { return message; }
}
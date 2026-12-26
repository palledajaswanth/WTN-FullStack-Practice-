# Day 4 - Exception Handling and Validation

Before this day, a wrong request gave an ugly error. In this lab I made the API send clear error messages with the correct status code.

Database used: `studentdb4`

    CREATE DATABASE studentdb4;

This project also needs the Validation dependency (spring-boot-starter-validation).

## Custom exceptions (Exercise 1)

- StudentNotFoundException is thrown when the id does not exist. Status 404.
- DuplicateStudentException is thrown when a student with the same email already exists. Status 409.
- InvalidMarksException is thrown when marks are not between 0 and 100. Status 400.

## Global exception handling (Exercise 2)

`GlobalExceptionHandler` has @ControllerAdvice. It catches the exceptions thrown from any controller and sends back a neat JSON with the time, status, error and message. Each method inside it uses @ExceptionHandler for one exception type.

## Validation (Exercise 3)

I added these rules on the Student class and used @Valid in the controller:

- student name cannot be empty
- email must be valid
- marks must be between 0 and 100

If more than one rule fails, all the messages come together in one response.

## New service class

I added `StudentService` in this lab. The business rules and the exceptions are in the service, and the controller only calls the service. This also helps for testing on Day 5.

## APIs

- GET /students, GET /students/{id}, POST /students, PUT /students/{id}, DELETE /students/{id}
- PUT /students/{id}/marks/{marks} changes only the marks

## What I tested

- GET /students/99 gave 404
- POST with the same email twice gave 409
- PUT /students/1/marks/150 gave 400
- POST with an empty name, a bad email or marks of 150 gave 400 with the messages

## What I learned

The flow is: the service throws an exception, the handler catches it, and Postman gets a proper status and message instead of a long Spring error page.

## Screenshots

In the screenshots folder.

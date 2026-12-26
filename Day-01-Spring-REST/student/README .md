# Day 1 - Spring REST API

This was my first Spring Boot lab. I made a small Student Management REST API where I can add, view, update and delete students.

There is no database yet. The students are kept in a normal Java list, so when I stop the application all the data is lost. From Day 2 the data goes into MySQL.

## What each student has

studentId, studentName, department, email and marks.

## Files in this project

- `Student.java` is the student class with the five fields, constructors, getters and setters.
- `StudentController.java` has all the API methods and the list that stores the students.
- `StudentApplication.java` just starts the application.

## The APIs

- GET /students gives all the students
- GET /students/{id} gives one student
- POST /students adds a new student
- PUT /students/{id} updates a student
- DELETE /students/{id} deletes a student

If the id is not found, the API sends 404 with a message "Student not found with id ...".

## How I ran it

I opened the project folder in VS Code and ran this in the terminal:

    .\mvnw spring-boot:run

When the terminal shows "Started StudentApplication", the server is running on port 8080. I opened http://localhost:8080/students in Chrome to check, and tested POST, PUT and DELETE in Postman.

For POST and PUT in Postman, I selected Body, then raw, then JSON.

## What I learned

- @RestController makes a class return JSON to the caller.
- @GetMapping, @PostMapping, @PutMapping and @DeleteMapping connect an HTTP method to a Java method.
- @PathVariable reads the id from the URL and @RequestBody reads the JSON that I send.
- ResponseEntity lets me choose the status code, like 200, 201 or 404.

## Screenshots

The Postman screenshots of all five APIs are in the screenshots folder.

# Day 5 - Spring Testing and Mocking

In this lab I wrote test cases instead of testing everything by hand in Postman. The tests are for the StudentService and the student REST APIs.

The project code is the same as Day 4. I only added test files in `src/test/java`.

## Test 1 - StudentServiceTest (JUnit and Mockito)

These tests do not use MySQL. Mockito makes a fake StudentRepository, so the tests run fast.

- @Mock creates the fake repository.
- @InjectMocks creates the real StudentService and puts the fake repository in it.
- when(...).thenReturn(...) tells the fake repository what to answer.
- verify(...) checks that a method was called (or not called).

What the tests check:

- creating a student
- creating a student with a duplicate email (should throw an exception and not save)
- getting a student by id and getting all students
- student not found
- deleting a student, and deleting a student that does not exist
- updating marks with a valid value and with 150

Each test has three steps: arrange (set the fake answers), act (call the method) and assert (check the result).

## Test 2 - StudentControllerTest (MockMvc)

MockMvc sends fake HTTP requests to the controller without starting the server. These tests check the status codes and the JSON for GET, POST, DELETE, the 404 case and the validation error.

## How to run

All tests of one class:

    .\mvnw test -Dtest=StudentServiceTest
    .\mvnw test -Dtest=StudentControllerTest

I gave the class name with -Dtest because the default test that Spring creates needs the database running.

When everything is fine, the terminal shows "Failures: 0, Errors: 0" and BUILD SUCCESS.

## What I learned

What a unit test is, why we use mocks, and how to check both the success case and the failure case of a method.

## Screenshots

The test results are in the screenshots folder.

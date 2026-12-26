# Day 3 - Spring Data JPA Advanced

This lab has three parts: pagination and sorting, relationships between tables, and my own JPQL queries.

I used a new database for this day called `studentdb3`:

    CREATE DATABASE studentdb3;

## Part 1 - Pagination and sorting

- /students/page?page=0&size=3 shows 3 students per page. Page numbers start from 0.
- /students/sort/name shows students from A to Z.
- /students/sort/marks shows the highest marks first.
- /students/department/CSE shows only the students of that department, page by page.

## Part 2 - Relationships

I made four entities: Student, Address, Department and Course.

- Student and Address is one-to-one. One student has one address, and the students table keeps an address_id.
- Department and Student is one-to-many. One department has many students, and the students table keeps a dept_id.
- Student and Course is many-to-many. MySQL needs a third table for this, so JPA created `student_course`.

I used @JsonIgnore and @JsonIgnoreProperties in a few places. Without them the JSON goes in a never ending loop (department shows students, student shows department again and so on).

## Part 3 - JPQL

I wrote four queries in StudentRepository with @Query. JPQL uses class names and field names, not table and column names.

- students with marks between two values
- search students by part of the name
- students of a department with marks above a value
- average marks of all students

## Order to test in Postman

1. POST /departments
2. POST /courses
3. POST /students (with department id and address inside the JSON)
4. POST /students/{studentId}/courses/{courseId} to enroll a student
5. Then the GET URLs for pagination, sorting and JPQL

A department must exist before a student is added, because the student needs a dept id.

## What I checked in MySQL

    SELECT * FROM students;
    SELECT * FROM address;
    SELECT * FROM student_course;

## What I learned

How foreign keys are stored for each type of relationship, how Pageable and Sort work, and how to write a query with @Query.

## Screenshots

All the results are in the screenshots folder.

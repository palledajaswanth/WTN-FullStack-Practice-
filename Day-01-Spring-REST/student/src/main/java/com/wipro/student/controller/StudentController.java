package com.wipro.student.controller;

import com.wipro.student.model.Student;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    // Day 1: no database yet, so we store students in memory
    private final List<Student> students = new ArrayList<>();

    public StudentController() {
        // Sample data so GET /students shows something at startup
        students.add(new Student(1, "Ravi Kumar", "CSE", "ravi@gmail.com", 85.5));
        students.add(new Student(2, "Sita Devi", "ECE", "sita@gmail.com", 92.0));
    }

    // GET /students -> all students
    @GetMapping
    public List<Student> getAllStudents() {
        return students;
    }

    // GET /students/{id} -> one student
    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable int id) {
        for (Student s : students) {
            if (s.getStudentId() == id) {
                return ResponseEntity.ok(s);
            }
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id " + id);
    }

    // POST /students -> add a student
    @PostMapping
    public ResponseEntity<Student> addStudent(@RequestBody Student student) {
        students.add(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    // PUT /students/{id} -> update a student
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(@PathVariable int id, @RequestBody Student updated) {
        for (Student s : students) {
            if (s.getStudentId() == id) {
                s.setStudentName(updated.getStudentName());
                s.setDepartment(updated.getDepartment());
                s.setEmail(updated.getEmail());
                s.setMarks(updated.getMarks());
                return ResponseEntity.ok(s);
            }
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id " + id);
    }

    // DELETE /students/{id} -> remove a student
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable int id) {
        boolean removed = students.removeIf(s -> s.getStudentId() == id);
        if (removed) {
            return ResponseEntity.ok("Student deleted successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id " + id);
    }
}
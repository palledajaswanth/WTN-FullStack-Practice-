package com.wipro.student.controller;

import com.wipro.student.model.Student;
import com.wipro.student.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired   // Spring creates the repository object and gives it to us
    private StudentRepository studentRepository;

    // GET /students -> findAll()
    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // GET /students/{id} -> findById()
    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable int id) {
        Optional<Student> student = studentRepository.findById(id);
        if (student.isPresent()) {
            return ResponseEntity.ok(student.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id " + id);
    }

    // POST /students -> save()
    @PostMapping
    public ResponseEntity<Student> addStudent(@RequestBody Student student) {
        Student saved = studentRepository.save(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // PUT /students/{id} -> findById() + save()
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(@PathVariable int id, @RequestBody Student updated) {
        Optional<Student> existing = studentRepository.findById(id);
        if (existing.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id " + id);
        }
        Student s = existing.get();
        s.setStudentName(updated.getStudentName());
        s.setDepartment(updated.getDepartment());
        s.setEmail(updated.getEmail());
        s.setMarks(updated.getMarks());
        return ResponseEntity.ok(studentRepository.save(s));
    }

    // DELETE /students/{id} -> deleteById()
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable int id) {
        if (!studentRepository.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id " + id);
        }
        studentRepository.deleteById(id);
        return ResponseEntity.ok("Student deleted successfully");
    }

    // ---- Exercise 2: custom repository methods ----

    // GET /students/department/CSE
    @GetMapping("/department/{dept}")
    public List<Student> getByDepartment(@PathVariable String dept) {
        return studentRepository.findByDepartment(dept);
    }

    // GET /students/name/Ravi
    @GetMapping("/name/{name}")
    public List<Student> getByName(@PathVariable String name) {
        return studentRepository.findByStudentName(name);
    }

    // GET /students/marks/80  -> students with marks greater than 80
    @GetMapping("/marks/{marks}")
    public List<Student> getByMarksGreaterThan(@PathVariable double marks) {
        return studentRepository.findByMarksGreaterThan(marks);
    }
}
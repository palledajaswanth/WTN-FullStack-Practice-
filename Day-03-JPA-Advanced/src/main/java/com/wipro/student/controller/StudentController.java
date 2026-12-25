package com.wipro.student.controller;

import com.wipro.student.model.Course;
import com.wipro.student.model.Department;
import com.wipro.student.model.Student;
import com.wipro.student.repository.CourseRepository;
import com.wipro.student.repository.DepartmentRepository;
import com.wipro.student.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private CourseRepository courseRepository;

    // ================= Basic CRUD (same idea as Day 2) =================

    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable int id) {
        Optional<Student> student = studentRepository.findById(id);
        if (student.isPresent()) {
            return ResponseEntity.ok(student.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id " + id);
    }

    @PostMapping
    public ResponseEntity<?> addStudent(@RequestBody Student student) {
        // The JSON only contains {"deptId": 1}. Load the real Department from the database.
        if (student.getDepartment() != null) {
            Optional<Department> dept = departmentRepository.findById(student.getDepartment().getDeptId());
            if (dept.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Department not found");
            }
            student.setDepartment(dept.get());
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(studentRepository.save(student));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable int id) {
        if (!studentRepository.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id " + id);
        }
        studentRepository.deleteById(id);
        return ResponseEntity.ok("Student deleted successfully");
    }

    // ================= Exercise 1: Pagination and Sorting =================

    // GET /students/page?page=0&size=3   (page numbers start from 0)
    @GetMapping("/page")
    public Page<Student> getStudentsPage(@RequestParam(defaultValue = "0") int page,
                                         @RequestParam(defaultValue = "3") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return studentRepository.findAll(pageable);
    }

    // GET /students/sort/name   -> A to Z
    @GetMapping("/sort/name")
    public List<Student> sortByName() {
        return studentRepository.findAll(Sort.by("studentName").ascending());
    }

    // GET /students/sort/marks  -> highest first
    @GetMapping("/sort/marks")
    public List<Student> sortByMarks() {
        return studentRepository.findAll(Sort.by("marks").descending());
    }

    // GET /students/department/CSE?page=0&size=2
    @GetMapping("/department/{deptName}")
    public Page<Student> getByDepartment(@PathVariable String deptName,
                                         @RequestParam(defaultValue = "0") int page,
                                         @RequestParam(defaultValue = "3") int size) {
        return studentRepository.findByDepartmentDeptName(deptName, PageRequest.of(page, size));
    }

    // ================= Exercise 2: Many-to-Many (enroll a student in a course) =================

    // POST /students/1/courses/2
    @PostMapping("/{studentId}/courses/{courseId}")
    public ResponseEntity<?> enrollInCourse(@PathVariable int studentId, @PathVariable int courseId) {
        Optional<Student> student = studentRepository.findById(studentId);
        Optional<Course> course = courseRepository.findById(courseId);
        if (student.isEmpty() || course.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student or course not found");
        }
        student.get().getCourses().add(course.get());
        return ResponseEntity.ok(studentRepository.save(student.get()));
    }

    // ================= Exercise 3: Custom JPQL queries =================

    // GET /students/marks-range?min=70&max=90
    @GetMapping("/marks-range")
    public List<Student> marksRange(@RequestParam double min, @RequestParam double max) {
        return studentRepository.findByMarksRange(min, max);
    }

    // GET /students/search?keyword=ra
    @GetMapping("/search")
    public List<Student> search(@RequestParam String keyword) {
        return studentRepository.searchByName(keyword);
    }

    // GET /students/department/CSE/above/80
    @GetMapping("/department/{dept}/above/{marks}")
    public List<Student> deptAboveMarks(@PathVariable String dept, @PathVariable double marks) {
        return studentRepository.findByDepartmentAndMarksAbove(dept, marks);
    }

    // GET /students/average-marks
    @GetMapping("/average-marks")
    public Double averageMarks() {
        return studentRepository.findAverageMarks();
    }
}
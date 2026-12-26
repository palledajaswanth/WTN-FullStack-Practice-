package com.wipro.student.marks;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/marks")
public class MarksController {

    @Autowired
    private MarksService marksService;

    @PostMapping
    public ResponseEntity<Marks> addMarks(@Valid @RequestBody Marks marks) {
        return ResponseEntity.status(HttpStatus.CREATED).body(marksService.addMarks(marks));
    }

    @GetMapping
    public List<Marks> getAllMarks() {
        return marksService.getAllMarks();
    }

    // GET /marks/student/1
    @GetMapping("/student/{studentId}")
    public List<Marks> getMarksByStudent(@PathVariable int studentId) {
        return marksService.getMarksByStudent(studentId);
    }

    // GET /marks/report/1
    @GetMapping("/report/{studentId}")
    public StudentReport getStudentReport(@PathVariable int studentId) {
        return marksService.getStudentReport(studentId);
    }
}
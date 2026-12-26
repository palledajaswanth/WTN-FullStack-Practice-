package com.wipro.marksservice.controller;

import com.wipro.marksservice.model.Marks;
import com.wipro.marksservice.service.MarksService;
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

    @GetMapping("/{id}")
    public Marks getMarksById(@PathVariable int id) {
        return marksService.getMarksById(id);
    }

    // GET /marks/student/1
    @GetMapping("/student/{studentId}")
    public List<Marks> getMarksByStudent(@PathVariable int studentId) {
        return marksService.getMarksByStudent(studentId);
    }

    // GET /marks/course/1
    @GetMapping("/course/{courseId}")
    public List<Marks> getMarksByCourse(@PathVariable int courseId) {
        return marksService.getMarksByCourse(courseId);
    }

    @DeleteMapping("/{id}")
    public String deleteMarks(@PathVariable int id) {
        marksService.deleteMarks(id);
        return "Marks deleted successfully";
    }
}
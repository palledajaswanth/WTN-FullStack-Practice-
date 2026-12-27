package com.wtn.marksservice.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.wtn.marksservice.entity.Marks;
import com.wtn.marksservice.service.MarksService;

import jakarta.validation.Valid;

import java.util.Map;

@RestController
@RequestMapping("/marks")
public class MarksController {

    @Autowired
    private MarksService service;

    @PostMapping
    public Marks addMarks(@Valid @RequestBody Marks marks) {
        return service.addMarks(marks);
    }

    @GetMapping
    public List<Marks> getAllMarks() {
        return service.getAllMarks();
    }

    @GetMapping("/{id}")
    public Marks getMarksById(@PathVariable int id) {
        return service.getMarksById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<Marks> getMarksByStudent(
            @PathVariable int studentId) {

        return service.getMarksByStudent(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<Marks> getMarksByCourse(
            @PathVariable int courseId) {

        return service.getMarksByCourse(courseId);
    }

    @PutMapping("/{id}")
    public Marks updateMarks(
            @PathVariable int id,
            @Valid @RequestBody Marks marks) {

        return service.updateMarks(id, marks);
    }

    @DeleteMapping("/{id}")
    public String deleteMarks(@PathVariable int id) {
        return service.deleteMarks(id);
    }
    
    @GetMapping("/details/{id}")
    public Map<String, Object> getCompleteDetails(
            @PathVariable int id) {

        return service.getCompleteDetails(id);
    }
}
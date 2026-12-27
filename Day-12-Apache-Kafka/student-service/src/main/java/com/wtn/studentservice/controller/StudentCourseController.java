package com.wtn.studentservice.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.wtn.studentservice.service.StudentCourseService;

@RestController
@RequestMapping("/students")
public class StudentCourseController {

    @Autowired
    private StudentCourseService service;

    @GetMapping("/course/{courseId}")
    public Map<String, Object> getCourseDetails(
            @PathVariable int courseId) {

        return service.getCourseDetails(courseId);
    }

    @GetMapping("/circuit-breaker/status")
    public Map<String, Object> getCircuitBreakerStatus() {

        return service.getCircuitBreakerStatus();
    }
}
package com.wipro.studentservice.controller;

import com.wipro.studentservice.client.CourseClient;
import com.wipro.studentservice.config.ResilienceConfig;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.client.circuitbreaker.CircuitBreakerFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CourseInfoController {

    @Autowired
    private CourseClient courseClient;

    @Autowired
    private CircuitBreakerFactory<?, ?> factory;

    @GetMapping("/students/available-courses")
    public Object getCourses() {
        return factory.create("courseService").run(
                () -> courseClient.getAllCourses(),
                error -> "Course Service is unavailable. Please try again later.");
    }

    @GetMapping("/students/circuit-state")
    public String getState() {
        return ResilienceConfig.state;
    }
}
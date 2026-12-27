package com.wtn.studentservice.service;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.wtn.studentservice.client.CourseClient;
import com.wtn.studentservice.dto.CourseDTO;

import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import feign.FeignException;

@Service
public class StudentCourseService {

    @Autowired
    private CourseClient courseClient;

    @Autowired
    private CircuitBreaker courseCircuitBreaker;

    public Map<String, Object> getCourseDetails(int courseId) {

        try {

            CourseDTO course = courseCircuitBreaker.executeSupplier(
                    () -> courseClient.getCourseById(courseId));

            Map<String, Object> result = new LinkedHashMap<>();

            result.put("status", "SUCCESS");
            result.put("course", course);
            result.put("circuitBreakerState",
                    courseCircuitBreaker.getState().name());

            return result;

        } catch (FeignException.NotFound e) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Course not found");

        } catch (RuntimeException e) {

            return fallbackMethod(courseId, e);
        }
    }

    public Map<String, Object> fallbackMethod(
            int courseId, Throwable exception) {

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("status", "FALLBACK");
        result.put("courseId", courseId);
        result.put("message",
                "Course Service is temporarily unavailable. Try again later.");

        result.put("circuitBreakerState",
                courseCircuitBreaker.getState().name());

        result.put("exception",
                exception.getClass().getSimpleName());

        return result;
    }

    public Map<String, Object> getCircuitBreakerStatus() {

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("name", courseCircuitBreaker.getName());

        result.put("state",
                courseCircuitBreaker.getState().name());

        result.put("failureRate",
                courseCircuitBreaker.getMetrics().getFailureRate());

        result.put("successfulCalls",
                courseCircuitBreaker.getMetrics()
                        .getNumberOfSuccessfulCalls());

        result.put("failedCalls",
                courseCircuitBreaker.getMetrics()
                        .getNumberOfFailedCalls());

        result.put("bufferedCalls",
                courseCircuitBreaker.getMetrics()
                        .getNumberOfBufferedCalls());

        result.put("notPermittedCalls",
                courseCircuitBreaker.getMetrics()
                        .getNumberOfNotPermittedCalls());

        return result;
    }
}
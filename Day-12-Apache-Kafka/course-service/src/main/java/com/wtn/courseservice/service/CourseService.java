package com.wtn.courseservice.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.wtn.courseservice.entity.Course;
import com.wtn.courseservice.repository.CourseRepository;

@Service
public class CourseService {

    @Autowired
    private CourseRepository repository;

    public Course addCourse(Course course) {

        if (repository.existsById(course.getCourseId())) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT, "Course already exists");
        }

        return repository.save(course);
    }

    public List<Course> getAllCourses() {
        return repository.findAll();
    }

    public Course getCourseById(int id) {

        return repository.findById(id).orElseThrow(
            () -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Course not found"));
    }

    public Course updateCourse(int id, Course course) {

        Course existing = getCourseById(id);

        existing.setCourseName(course.getCourseName());
        existing.setDepartment(course.getDepartment());
        existing.setCredits(course.getCredits());

        return repository.save(existing);
    }

    public String deleteCourse(int id) {

        repository.delete(getCourseById(id));

        return "Course deleted successfully";
    }

    public List<Course> getByDepartment(String department) {
        return repository.findByDepartment(department);
    }
}
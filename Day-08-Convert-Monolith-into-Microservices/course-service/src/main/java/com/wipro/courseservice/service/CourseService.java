package com.wipro.courseservice.service;

import com.wipro.courseservice.exception.ResourceNotFoundException;
import com.wipro.courseservice.model.Course;
import com.wipro.courseservice.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    public Course addCourse(Course course) {
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(int id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id " + id));
    }

    public Course updateCourse(int id, Course updated) {
        Course existing = getCourseById(id);
        existing.setCourseName(updated.getCourseName());
        existing.setCredits(updated.getCredits());
        existing.setDepartment(updated.getDepartment());
        return courseRepository.save(existing);
    }

    public void deleteCourse(int id) {
        courseRepository.delete(getCourseById(id));
    }
}
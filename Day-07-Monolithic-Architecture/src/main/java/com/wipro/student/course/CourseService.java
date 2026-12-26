package com.wipro.student.course;

import com.wipro.student.common.ResourceNotFoundException;
import com.wipro.student.department.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    // DEPENDENCY: Course module -> Department module
    @Autowired
    private DepartmentService departmentService;

    public Course addCourse(Course course) {
        // A course must belong to an existing department (plain Java method call)
        departmentService.getDepartmentById(course.getDepartmentId());
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(int id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id " + id));
    }
}
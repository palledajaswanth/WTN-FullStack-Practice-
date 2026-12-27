package com.wtn.courseservice.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wtn.courseservice.entity.Course;

public interface CourseRepository
        extends JpaRepository<Course, Integer> {

    List<Course> findByDepartment(String department);
}
package com.wipro.marksservice.service;

import com.wipro.marksservice.exception.ResourceNotFoundException;
import com.wipro.marksservice.model.Marks;
import com.wipro.marksservice.repository.MarksRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    @Autowired
    private MarksRepository marksRepository;

    // NOTE: we do NOT check here if the student or the course exists.
    // They are in other services now. On Day 9 we will call them with OpenFeign.
    public Marks addMarks(Marks marks) {
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public Marks getMarksById(int id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marks not found with id " + id));
    }

    public List<Marks> getMarksByStudent(int studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    public List<Marks> getMarksByCourse(int courseId) {
        return marksRepository.findByCourseId(courseId);
    }

    public void deleteMarks(int id) {
        marksRepository.delete(getMarksById(id));
    }
}
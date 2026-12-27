package com.wtn.marksservice.kafka;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class StudentEventConsumer {

    @KafkaListener(
            topics = "student-events",
            groupId = "marks-service-group"
    )
    public void receiveStudentRegistrationEvent(String message) {

        System.out.println("-----------------------------------");

        System.out.println("Kafka Event Received in Marks Service");

        System.out.println(message);

        System.out.println("-----------------------------------");
    }
}
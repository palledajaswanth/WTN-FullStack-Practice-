package com.wtn.studentservice.config;

import java.time.Duration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerConfig;
import feign.FeignException;

@Configuration
public class CircuitBreakerConfiguration {

    @Bean
    public CircuitBreaker courseCircuitBreaker() {

        CircuitBreakerConfig config = CircuitBreakerConfig.custom()
                .failureRateThreshold(50)
                .slidingWindowSize(4)
                .minimumNumberOfCalls(4)
                .waitDurationInOpenState(Duration.ofSeconds(30))
                .permittedNumberOfCallsInHalfOpenState(2)
                .automaticTransitionFromOpenToHalfOpenEnabled(true)
                .ignoreExceptions(FeignException.NotFound.class)
                .build();

        CircuitBreaker breaker =
                CircuitBreaker.of("courseService", config);

        breaker.getEventPublisher()
                .onStateTransition(event ->
                        System.out.println(
                                "Circuit Breaker State: "
                                + event.getStateTransition()));

        return breaker;
    }
}
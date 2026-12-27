package com.wtn.apigateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;

@Configuration
public class GatewayConfig {

    @Bean
    public RouteLocator gatewayRoutes(RouteLocatorBuilder builder) {

        return builder.routes()

            .route("student-service", r -> r
                .path("/api/students", "/api/students/**")
                .filters(f -> f.stripPrefix(1))
                .uri("lb://student-service"))

            .route("course-service", r -> r
                .path("/api/courses", "/api/courses/**")
                .filters(f -> f.stripPrefix(1))
                .uri("lb://course-service"))

            .route("marks-service", r -> r
                .path("/api/marks", "/api/marks/**")
                .filters(f -> f.stripPrefix(1))
                .uri("lb://marks-service"))

            .build();
    }
}
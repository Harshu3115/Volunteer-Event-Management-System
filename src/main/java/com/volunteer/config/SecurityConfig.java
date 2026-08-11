package com.volunteer.config;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.volunteer.security.JwtAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    SecurityFilterChain security(HttpSecurity http) throws Exception {

        http

            .cors(cors -> {})        // <-- ADD THIS
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

            		.requestMatchers(
            	            "/api/users/login",
            	            "/api/users/register",
            	            "/api/users/verify-otp"
            	    ).permitAll()

            		.requestMatchers("/api/users/profile")
            	    .hasAnyRole("ORGANIZER", "VOLUNTEER")

            	    .requestMatchers("/api/users/**")
            	    .hasRole("ORGANIZER")

            	 // Organizer only
            	    .requestMatchers(HttpMethod.POST, "/api/events")
            	    .hasRole("ORGANIZER")

            	    .requestMatchers(HttpMethod.PUT, "/api/events/**")
            	    .hasRole("ORGANIZER")

            	    // Volunteer endpoints
            	    .requestMatchers(HttpMethod.POST, "/api/events/register")
            	    .hasRole("VOLUNTEER")

            	    .requestMatchers(HttpMethod.POST, "/api/events/*/checkin")
            	    .hasRole("VOLUNTEER")

            	    .requestMatchers(HttpMethod.POST, "/api/events/feedback")
            	    .hasRole("VOLUNTEER")

            	    .requestMatchers(HttpMethod.DELETE, "/api/events/cancel/**")
            	    .hasRole("VOLUNTEER")

            	    // Everyone logged in
            	    .requestMatchers(HttpMethod.GET, "/api/events/**")
            	    .hasAnyRole("ORGANIZER", "VOLUNTEER")

            	    // Organizer delete event
            	    .requestMatchers(HttpMethod.DELETE, "/api/events/**")
            	    .hasRole("ORGANIZER")

                .anyRequest()
                .authenticated()
            )

            .addFilterBefore(
                    jwtAuthenticationFilter,
                    UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
                List.of("http://localhost:5173"));

        configuration.setAllowedMethods(
                List.of("GET","POST","PUT","DELETE","OPTIONS"));

        configuration.setAllowedHeaders(
                List.of("*"));

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
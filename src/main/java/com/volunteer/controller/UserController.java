package com.volunteer.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Map;

import com.volunteer.dto.UpdateUserRequest;
import com.volunteer.dto.VerifyOtpRequest;
import com.volunteer.dto.VolunteerDto;
import com.volunteer.model.User;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.volunteer.dto.LoginRequest;
import com.volunteer.dto.LoginResponse;
import com.volunteer.dto.RegisterRequest;
import com.volunteer.dto.UpcomingEventDto;
import com.volunteer.model.User;
import com.volunteer.repository.UserRepository;
import com.volunteer.repository.UserRepository;
import com.volunteer.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class UserController {

    private final UserService service;
    @Autowired
    private UserService userService;

    public UserController(UserService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @Valid @RequestBody RegisterRequest request) {

        return ResponseEntity.ok(service.register(request));

    }
    
    @GetMapping("/volunteers")
    public ResponseEntity<List<VolunteerDto>> getVolunteers() {

        return ResponseEntity.ok(service.getVolunteers());

    }
    
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {

        return ResponseEntity.ok(service.login(request));

    }
    
    @Autowired
    private UserRepository userRepository;

    @GetMapping("/profile")
    public Map<String, Object> profile(Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow();

        Map<String, Object> response = new HashMap<>();

        response.put("name", user.getName());
        response.put("email", user.getEmail());
        response.put("phone", user.getPhone());
        response.put("address", user.getAddress());
        response.put("role", user.getRole());
        response.put("createdAt", user.getCreatedAt());

        return response;
    }
    
    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(
            Authentication authentication,
            @RequestBody UpdateUserRequest request) {

        return ResponseEntity.ok(
                service.updateProfile(
                        authentication.getName(),
                        request));
    }
    
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {

        return ResponseEntity.ok(service.getAllUsers());
    }
    
    @DeleteMapping("/{email}")
    public ResponseEntity<String> deleteUser(
            @PathVariable String email) {

        return ResponseEntity.ok(
                service.deleteUser(email));
    }
    
    
    @GetMapping("/upcoming-events")
    public ResponseEntity<List<UpcomingEventDto>> getUpcomingEvents(
            Authentication authentication) {

        return ResponseEntity.ok(
                service.getUpcomingEvents(authentication.getName())
        );
    }
    
    @PostMapping("/verify-otp")
    public ResponseEntity<String> verifyOtp(
            @RequestBody VerifyOtpRequest request) {

        return ResponseEntity.ok(
                userService.verifyOtp(request)
        );
    }
    
    

}
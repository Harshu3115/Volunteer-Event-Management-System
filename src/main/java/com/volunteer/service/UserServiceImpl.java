package com.volunteer.service;

import java.time.LocalDateTime;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.volunteer.dto.DashboardResponse;
import com.volunteer.dto.LoginRequest;
import com.volunteer.dto.LoginResponse;
import com.volunteer.dto.RegisterRequest;
import com.volunteer.dto.UpcomingEventDto;
import com.volunteer.dto.UpdateUserRequest;
import com.volunteer.dto.VerifyOtpRequest;
import com.volunteer.dto.VolunteerDto;
import com.volunteer.model.Event;
import com.volunteer.model.EventRegistration;
import com.volunteer.model.User;
import com.volunteer.repository.EventRegistrationRepository;
import com.volunteer.repository.EventRepository;
import com.volunteer.repository.UserRepository;
import com.volunteer.security.JwtUtil;

@Service
public class UserServiceImpl implements UserService {
	
	

    private final UserRepository repository;
    private final EventRegistrationRepository registrationRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final EventRepository eventRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private EmailService emailService;

    public UserServiceImpl(UserRepository repository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil,
            EventRegistrationRepository registrationRepository,
            EventRepository eventRepository) {

this.repository = repository;
this.passwordEncoder = passwordEncoder;
this.jwtUtil = jwtUtil;
this.registrationRepository = registrationRepository;
this.eventRepository = eventRepository;
}

    @Override
    public String register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());

        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        // Save selected role
        user.setRole(request.getRole());
        
        String otp = String.valueOf(
                (int)(1000 + Math.random() * 9000)
        );
        
        user.setOtp(otp);

        user.setOtpExpiry(
                LocalDateTime.now().plusMinutes(10)
        );

        user.setEnabled(false);

        userRepository.save(user);

        emailService.sendOtpEmail(
                user.getEmail(),
                otp
        );

        return "Registration Successful. OTP sent to your email.";
    }

    @Override
    public LoginResponse login(LoginRequest request) {

    	User user = repository.findByEmail(request.getEmail())
    	        .orElseThrow(() -> new RuntimeException("User Not Found"));

    	if (!user.isEnabled()) {
    	    throw new RuntimeException("Please verify your email first.");
    	}

    	if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
    	    throw new RuntimeException("Invalid Password");
    	}

        String token = jwtUtil.generateToken(user.getEmail());

        return new LoginResponse(
                token,
                user.getEmail(),
                user.getRole()
        );
    }

    @Override
    public User getProfile(String email) {

        return repository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User Not Found"));
    }

    @Override
    public User updateProfile(String email, UpdateUserRequest request) {

        User user = repository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        user.setName(request.getName());
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());

        return repository.save(user);
    }

    @Override
    public List<User> getAllUsers() {

        return repository.findAll();
    }

    @Override
    public String deleteUser(String email) {

        User user = repository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        repository.delete(user);

        return "User Deleted Successfully";
    }

    @Override
    public List<VolunteerDto> getVolunteers() {

        List<VolunteerDto> volunteers = new ArrayList<>();

        List<User> users = repository.findByRole("VOLUNTEER");

        for (User user : users) {

            VolunteerDto dto = new VolunteerDto();

            dto.setEmail(user.getEmail());
            dto.setName(user.getName());
            dto.setEmail(user.getEmail());
            dto.setPhone(user.getPhone());
            dto.setAddress(user.getAddress());
            dto.setRole(user.getRole());
            dto.setJoinedDate(user.getCreatedAt());

            dto.setRegisteredEvents(
            	    registrationRepository.countByEmailId(user.getEmail())
            	);

            volunteers.add(dto);
        }

        return volunteers;
    }
    
    @Override
    public DashboardResponse getVolunteerDashboard(String email) {

        DashboardResponse response = new DashboardResponse();

        long totalRegistrations =
                registrationRepository.countByEmailId(email);

        long upcoming = 0;
        long completed = 0;

        List<EventRegistration> registrations =
                registrationRepository.findByEmailId(email);

        for (EventRegistration registration : registrations) {

            Event event = eventRepository
                    .findById(registration.getEventId())
                    .orElse(null);

            if (event == null) {
                continue;
            }

            if ("UPCOMING".equalsIgnoreCase(event.getStatus())) {
                upcoming++;
            }

            if ("COMPLETED".equalsIgnoreCase(event.getStatus())) {
                completed++;
            }
        }

        response.setTotalEvents(totalRegistrations);
        response.setTotalRegistrations(totalRegistrations);
        response.setUpcomingEvents(upcoming);
        response.setCompletedEvents(completed);

        return response;
    }
    
    
    @Override
    public List<UpcomingEventDto> getUpcomingEvents(String email) {

        List<UpcomingEventDto> list = new ArrayList<>();

        List<EventRegistration> registrations =
                registrationRepository.findByEmailId(email);

        for (EventRegistration registration : registrations) {

            Event event = eventRepository
                    .findById(registration.getEventId())
                    .orElse(null);

            if (event == null) {
                continue;
            }

            if ("UPCOMING".equalsIgnoreCase(event.getStatus())) {

                UpcomingEventDto dto = new UpcomingEventDto();

                dto.setEventId(event.getEventId());
                dto.setEventName(event.getEventName());
                dto.setCity(event.getCity());
                dto.setEventStartDate(event.getEventStartDate());
                dto.setEventTime(event.getEventTime());
                dto.setStatus(event.getStatus());

                list.add(dto);
            }
        }

        return list;
    }
    
    @Override
    public String verifyOtp(VerifyOtpRequest request) {

        User user = repository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        if (!user.getOtp().equals(request.getOtp())) {
            throw new RuntimeException("Invalid OTP");
        }

        if (user.getOtpExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("OTP Expired");
        }

        user.setEnabled(true);
        user.setOtp(null);
        user.setOtpExpiry(null);

        repository.save(user);

        return "Email Verified Successfully";
    }
    
}
package com.volunteer.service;

import java.util.List;


import org.jspecify.annotations.Nullable;

import com.volunteer.dto.DashboardResponse;
import com.volunteer.dto.LoginRequest;
import com.volunteer.dto.LoginResponse;
import com.volunteer.dto.RegisterRequest;
import com.volunteer.dto.UpcomingEventDto;
import com.volunteer.dto.UpdateUserRequest;
import com.volunteer.dto.VerifyOtpRequest;
import com.volunteer.dto.VolunteerDto;
import com.volunteer.model.User;

public interface UserService {

    String register(RegisterRequest request);

    LoginResponse login(LoginRequest request);
    
    User getProfile(String email);

    User updateProfile(String email, UpdateUserRequest request);

    List<User> getAllUsers();

    String deleteUser(String email);

    List<VolunteerDto> getVolunteers();
    DashboardResponse getVolunteerDashboard(String email);
    List<UpcomingEventDto> getUpcomingEvents(String email);
    String verifyOtp(VerifyOtpRequest request);

}
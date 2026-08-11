package com.volunteer.service;

public interface EmailService {

    void sendRegistrationEmail(String to, String eventName);

    void sendCancellationEmail(String to, String eventName);

    // NEW
    void sendEventCreatedEmail(String organizerEmail, String eventName);

    void sendVolunteerCancelledEmail(String organizerEmail,
                                     String volunteerEmail,
                                     String eventName);

    void sendFeedbackNotification(String organizerEmail,
                                  String volunteerEmail,
                                  String eventName,
                                  int rating);
    
    void sendOtpEmail(String to, String otp);	
}
package com.volunteer.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailServiceImpl implements EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Override
    public void sendRegistrationEmail(String to, String eventName) {

        SimpleMailMessage mail = new SimpleMailMessage();

        mail.setTo(to);
        mail.setSubject("Event Registration Successful");
        mail.setText(
                "Hello,\n\n" +
                "You have successfully registered for:\n\n" +
                eventName +
                "\n\nThank you for volunteering.");

        mailSender.send(mail);
    }

    @Override
    public void sendCancellationEmail(String to, String eventName) {

        SimpleMailMessage mail = new SimpleMailMessage();

        mail.setTo(to);
        mail.setSubject("Event Registration Cancelled");
        mail.setText(
                "Your registration for " +
                eventName +
                " has been cancelled.");

        mailSender.send(mail);
    }
    
    private void sendEmail(String to, String subject, String body) {

        SimpleMailMessage mail = new SimpleMailMessage();

        mail.setTo(to);

        mail.setSubject(subject);

        mail.setText(body);

        mailSender.send(mail);

    }
    
    @Override
    public void sendEventCreatedEmail(String organizerEmail,
                                      String eventName) {

        String subject = "Event Created Successfully";

        String body =
                "Hello Organizer,\n\n" +
                "Your event \"" + eventName + "\" has been created successfully.\n\n" +
                "Volunteer Management System";

        sendEmail(organizerEmail, subject, body);

    }
    
    @Override
    public void sendVolunteerCancelledEmail(String organizerEmail,
                                            String volunteerEmail,
                                            String eventName) {

        String subject = "Volunteer Cancelled Registration";

        String body =
                "Hello Organizer,\n\n" +
                "Volunteer : " + volunteerEmail +
                "\n\nCancelled registration for:\n\n" +
                eventName +
                "\n\nVolunteer Management System";

        sendEmail(organizerEmail, subject, body);

    }
    
    @Override
    public void sendFeedbackNotification(String organizerEmail,
                                         String volunteerEmail,
                                         String eventName,
                                         int rating) {

        String subject = "New Feedback Received";

        String body =
                "Hello Organizer,\n\n" +
                "Volunteer : " + volunteerEmail +
                "\nEvent : " + eventName +
                "\nRating : " + rating + "/5" +
                "\n\nPlease login to read the feedback." +
                "\n\nVolunteer Management System";

        sendEmail(organizerEmail, subject, body);

    }
    
    @Override
    public void sendOtpEmail(String to, String otp) {

        SimpleMailMessage mail = new SimpleMailMessage();

        mail.setTo(to);

        mail.setSubject("Verify Your Volunteer Account");

        mail.setText(
                "Hello,\n\n" +
                "Welcome to Volunteer Management System.\n\n" +
                "Your OTP for email verification is:\n\n" +
                otp +
                "\n\nThis OTP is valid for 10 minutes.\n\n" +
                "Thank You!"
        );

        mailSender.send(mail);
    }
}
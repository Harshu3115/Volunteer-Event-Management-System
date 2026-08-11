package com.volunteer.service;

import java.util.List;

import com.volunteer.dto.DashboardResponse;
import com.volunteer.dto.EventRequest;
import com.volunteer.dto.FeedbackRequest;
import com.volunteer.dto.MyRegistrationDto;
import com.volunteer.model.Event;
import com.volunteer.model.EventRegistration;
import com.volunteer.model.Feedback;

public interface EventService {

    Event createEvent(EventRequest request, String organizerEmail);
    
    List<Event> getAllEvents(String organizerEmail);
    
    Event getEventById(Long id);
    
    Event updateEvent(Long id, EventRequest request, String organizerEmail);

    String deleteEvent(Long id, String organizerEmail);
    
    List<Event> getUpcomingEvents();
    
    
    String registerForEvent(Long eventId, String email);
    
    List<MyRegistrationDto> getMyRegistrations(String email);
    
    List<EventRegistration> getParticipants(Long eventId);

    String cancelRegistration(Long eventId, String email);
    
    long getParticipantCount(Long eventId);
    
    DashboardResponse getDashboard();
    
    String checkIn(Long eventId, String email);

    List<EventRegistration> getAttendance(Long eventId);
    
    String submitFeedback(FeedbackRequest request, String email);

    List<Feedback> getFeedback(Long eventId);

    double getAverageRating(Long eventId);
}
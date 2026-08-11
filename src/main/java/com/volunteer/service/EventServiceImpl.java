package com.volunteer.service;

import java.util.List;
import java.util.ArrayList;
import com.volunteer.dto.MyRegistrationDto;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.volunteer.dto.DashboardResponse;
import com.volunteer.dto.EventRequest;
import com.volunteer.dto.FeedbackRequest;
import com.volunteer.model.Event;
import com.volunteer.model.EventRegistration;
import com.volunteer.model.Feedback;
import com.volunteer.repository.EventRegistrationRepository;
import com.volunteer.repository.EventRepository;
import com.volunteer.repository.FeedbackRepository;

@Service
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;

    public EventServiceImpl(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    @Override
    public Event createEvent(EventRequest request, String organizerEmail) {

        Event event = new Event();

        event.setEventName(request.getEventName());
        event.setDescription(request.getDescription());
        event.setAddress(request.getAddress());
        event.setCity(request.getCity());
        event.setEventStartDate(request.getEventStartDate());
        event.setEventEndDate(request.getEventEndDate());
        event.setEventTime(request.getEventTime());
        event.setMaxAllowedRegistrations(request.getMaxAllowedRegistrations());
        event.setRegistrationAllowed(request.getRegistrationAllowed());

        event.setOrganizerEmail(organizerEmail);

        Event savedEvent = eventRepository.save(event);

        emailService.sendEventCreatedEmail(
                organizerEmail,
                savedEvent.getEventName());

        return savedEvent;
    }

    @Override
    public List<Event> getAllEvents(String organizerEmail) {

        return eventRepository.findByOrganizerEmailOrderByCreatedAtDesc(organizerEmail);

    }
    
    @Override
    public Event getEventById(Long id) {

        return eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event Not Found"));
    }
    
    @Override
    public Event updateEvent(Long id,
                             EventRequest request,
                             String organizerEmail) {

        Event event = eventRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Event Not Found"));

        if (!event.getOrganizerEmail().equals(organizerEmail)) {
            throw new RuntimeException("You are not authorized to update this event.");
        }

        event.setEventName(request.getEventName());
        event.setDescription(request.getDescription());
        event.setAddress(request.getAddress());
        event.setCity(request.getCity());
        event.setEventStartDate(request.getEventStartDate());
        event.setEventEndDate(request.getEventEndDate());
        event.setEventTime(request.getEventTime());
        event.setMaxAllowedRegistrations(request.getMaxAllowedRegistrations());
        event.setRegistrationAllowed(request.getRegistrationAllowed());

        System.out.println("Before Update : " + event.getStatus());

        event.setStatus(request.getStatus());

        System.out.println("After Update : " + event.getStatus());

        return eventRepository.save(event);
    }
    
    @Override
    public String deleteEvent(Long id, String organizerEmail) {

        Event event = eventRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Event Not Found"));

        if (!event.getOrganizerEmail().equals(organizerEmail)) {
            throw new RuntimeException("You are not authorized to delete this event.");
        }

        eventRepository.delete(event);

        return "Event Deleted Successfully";
    }
    
    @Override
    public List<Event> getUpcomingEvents() {

        return eventRepository.findByStatusOrderByEventStartDateAsc("UPCOMING");

    }
    
    
    @Autowired
    private EventRegistrationRepository registrationRepository;
    
    @Autowired
    private EmailService emailService;
    
    @Override
    public String registerForEvent(Long eventId, String email) {

        if (registrationRepository.existsByEventIdAndEmailId(eventId, email)) {
            return "Already Registered";
        }

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event Not Found"));

        EventRegistration registration = new EventRegistration();

        registration.setEventId(event.getEventId());
        registration.setEmailId(email);

        registrationRepository.save(registration);

     // Send confirmation email
     emailService.sendRegistrationEmail(
             email,
             event.getEventName());

     return "Registration Successful";
    }
    
    
    @Override
    public List<MyRegistrationDto> getMyRegistrations(String email) {

        List<MyRegistrationDto> registrations = new ArrayList<>();

        List<EventRegistration> registrationList =
                registrationRepository.findByEmailId(email);

        for (EventRegistration registration : registrationList) {

            Event event = eventRepository
                    .findById(registration.getEventId())
                    .orElse(null);

            if (event == null) {
                continue;
            }

            MyRegistrationDto dto = new MyRegistrationDto();

            dto.setRegistrationId(registration.getId());

            dto.setEventId(event.getEventId());

            dto.setEventName(event.getEventName());

            dto.setCity(event.getCity());

            dto.setEventStartDate(event.getEventStartDate());

            dto.setEventTime(event.getEventTime());

            dto.setStatus(event.getStatus());

            dto.setRegisteredAt(registration.getRegisteredAt());

            dto.setCheckedIn(registration.getCheckedIn());

            registrations.add(dto);

        }

        return registrations;

    }
    
    @Override
    public List<EventRegistration> getParticipants(Long eventId) {

        return registrationRepository.findByEventId(eventId);

    }
    
    @Override
    public String cancelRegistration(Long eventId, String email) {

        EventRegistration registration =
                registrationRepository.findByEventIdAndEmailId(eventId, email)
                        .orElseThrow(() ->
                                new RuntimeException("Registration Not Found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() ->
                        new RuntimeException("Event Not Found"));
        
        emailService.sendVolunteerCancelledEmail(
                event.getOrganizerEmail(),
                email,
                event.getEventName());

        registrationRepository.delete(registration);

        emailService.sendCancellationEmail(
                email,
                event.getEventName());

        return "Registration Cancelled Successfully";
    }
    
    
    @Override
    public long getParticipantCount(Long eventId) {

        return registrationRepository.countByEventId(eventId);
    }
    
    
    @Override
    public DashboardResponse getDashboard() {

        long totalEvents = eventRepository.count();

        long totalRegistrations = registrationRepository.count();

        long upcomingEvents =
                eventRepository.countByStatus("UPCOMING");

        long completedEvents =
                eventRepository.countByStatus("COMPLETED");

        return new DashboardResponse(
                totalEvents,
                totalRegistrations,
                upcomingEvents,
                completedEvents
        );
    }
    
    @Override
    public String checkIn(Long eventId, String email) {

        EventRegistration registration =
                registrationRepository.findByEventIdAndEmailId(eventId, email)
                        .orElseThrow(() ->
                                new RuntimeException("Registration Not Found"));

        if (registration.getCheckedIn()) {
            return "Already Checked In";
        }

        registration.setCheckedIn(true);

        registrationRepository.save(registration);

        return "Check-In Successful";
    }
    
    @Override
    public List<EventRegistration> getAttendance(Long eventId) {

        return registrationRepository.findByEventId(eventId);
    }
    
    
    @Autowired
    private FeedbackRepository feedbackRepository;
    
    @Override
    public String submitFeedback(FeedbackRequest request, String email) {

        Feedback feedback = new Feedback();

        feedback.setEventId(request.getEventId());
        feedback.setEmailId(email);
        feedback.setRating(request.getRating());
        feedback.setMessage(request.getMessage());

        feedbackRepository.save(feedback);

        Event event = eventRepository.findById(request.getEventId())
                .orElseThrow(() ->
                        new RuntimeException("Event Not Found"));

        emailService.sendFeedbackNotification(
                event.getOrganizerEmail(),
                email,
                event.getEventName(),
                request.getRating());

        return "Feedback Submitted Successfully";

    }
    
    @Override
    public List<Feedback> getFeedback(Long eventId) {

        return feedbackRepository.findByEventId(eventId);

    }
    
    @Override
    public double getAverageRating(Long eventId) {

        List<Feedback> feedbackList =
                feedbackRepository.findByEventId(eventId);

        if (feedbackList.isEmpty()) {
            return 0;
        }

        double total = 0;

        for (Feedback feedback : feedbackList) {
            total += feedback.getRating();
        }

        return total / feedbackList.size();
    }

	
}
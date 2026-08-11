package com.volunteer.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.volunteer.dto.DashboardResponse;
import com.volunteer.dto.EventRequest;
import com.volunteer.dto.FeedbackRequest;
import com.volunteer.dto.MyRegistrationDto;
import com.volunteer.dto.RegistrationRequest;
import com.volunteer.model.Event;
import com.volunteer.model.EventRegistration;
import com.volunteer.model.Feedback;
import com.volunteer.service.EventService;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @PostMapping
    public ResponseEntity<Event> createEvent(
            @RequestBody EventRequest request,
            Authentication authentication) {

        String organizerEmail = authentication.getName();

        Event event = eventService.createEvent(request, organizerEmail);

        return ResponseEntity.ok(event);
    }
    
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents(
            Authentication authentication) {

        return ResponseEntity.ok(

                eventService.getAllEvents(
                        authentication.getName())

        );

    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable Long id) {

        return ResponseEntity.ok(eventService.getEventById(id));

    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(
            @PathVariable Long id,
            @RequestBody EventRequest request,
            Authentication authentication) {

        System.out.println("Received Status : " + request.getStatus());

        String email = authentication.getName();

        return ResponseEntity.ok(
                eventService.updateEvent(id, request, email)
        );
    }	
    
    @GetMapping("/upcoming")
    public List<Event> getUpcomingEvents() {

        return eventService.getUpcomingEvents();

    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEvent(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                eventService.deleteEvent(
                        id,
                        authentication.getName()));
    }
    
    
    @PostMapping("/register")
    public ResponseEntity<String> registerForEvent(
            @RequestBody RegistrationRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                eventService.registerForEvent(
                        request.getEventId(),
                        email));
    }
    
    
    @GetMapping("/my-registrations")
    public ResponseEntity<List<MyRegistrationDto>> myRegistrations(
            Authentication authentication) {

        return ResponseEntity.ok(
                eventService.getMyRegistrations(
                        authentication.getName()
                )
        );
    }
    
    
    @GetMapping("/{eventId}/participants")
    public ResponseEntity<List<EventRegistration>> participants(
            @PathVariable Long eventId){

        return ResponseEntity.ok(
                eventService.getParticipants(eventId));

    }
    
    @DeleteMapping("/cancel/{eventId}")
    public ResponseEntity<String> cancelRegistration(
            @PathVariable Long eventId,
            Authentication authentication){

        String email = authentication.getName();

        return ResponseEntity.ok(
                eventService.cancelRegistration(eventId, email));

    }
    
    @GetMapping("/{eventId}/count")
    public ResponseEntity<Long> participantCount(
            @PathVariable Long eventId){

        return ResponseEntity.ok(
                eventService.getParticipantCount(eventId));

    }
    
    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> dashboard() {

        return ResponseEntity.ok(
                eventService.getDashboard());

    }
    
    @PostMapping("/{eventId}/checkin")
    public ResponseEntity<String> checkIn(
            @PathVariable Long eventId,
            Authentication authentication) {

        System.out.println("User : " + authentication.getName());
        System.out.println("Authorities : " + authentication.getAuthorities());

        String email = authentication.getName();

        return ResponseEntity.ok(
                eventService.checkIn(eventId, email));
    }
    
    @GetMapping("/{eventId}/attendance")
    public ResponseEntity<List<EventRegistration>> attendance(
            @PathVariable Long eventId) {

        return ResponseEntity.ok(
                eventService.getAttendance(eventId));
    }
    
    @PostMapping("/feedback")
    public ResponseEntity<String> submitFeedback(
            @RequestBody FeedbackRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                eventService.submitFeedback(
                        request,
                        authentication.getName()));
    }
    
    @GetMapping("/{eventId}/feedback")
    public ResponseEntity<List<Feedback>> feedback(
            @PathVariable Long eventId) {

        return ResponseEntity.ok(
                eventService.getFeedback(eventId));
    }
    
    
    @GetMapping("/{eventId}/rating")
    public ResponseEntity<Double> rating(
            @PathVariable Long eventId) {

        return ResponseEntity.ok(
                eventService.getAverageRating(eventId));
    }
}
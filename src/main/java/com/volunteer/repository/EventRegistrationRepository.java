package com.volunteer.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.volunteer.model.EventRegistration;

public interface EventRegistrationRepository
        extends JpaRepository<EventRegistration, Long> {

    boolean existsByEventIdAndEmailId(Long eventId, String emailId);

    List<EventRegistration> findByEmailId(String emailId);

    List<EventRegistration> findByEventId(Long eventId);

    Optional<EventRegistration> findByEventIdAndEmailId(Long eventId,
                                                        String emailId);
    
    long countByEventId(Long eventId);
    
    long count();
    long countByEmailId(String emailId);
    
    List<EventRegistration> findTop5ByOrderByRegisteredAtDesc();
}
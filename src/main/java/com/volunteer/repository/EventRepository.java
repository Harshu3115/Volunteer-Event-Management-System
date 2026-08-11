package com.volunteer.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.volunteer.model.Event;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    long count();

    long countByStatus(String status);

    List<Event> findByStatusOrderByEventStartDateAsc(String status);
    List<Event> findByOrganizerEmailOrderByCreatedAtDesc(String organizerEmail);

}
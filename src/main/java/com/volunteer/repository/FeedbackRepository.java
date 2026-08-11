package com.volunteer.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.volunteer.model.Feedback;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    List<Feedback> findByEventId(Long eventId);

}
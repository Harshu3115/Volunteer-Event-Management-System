package com.volunteer.service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.volunteer.dto.ActivityDto;
import com.volunteer.dto.DashboardChartDto;
import com.volunteer.dto.DashboardStatsDto;
import com.volunteer.dto.NotificationDto;
import com.volunteer.dto.RecentApplicationDto;
import com.volunteer.model.Event;
import com.volunteer.model.EventRegistration;
import com.volunteer.model.User;
import com.volunteer.repository.EventRegistrationRepository;
import com.volunteer.repository.EventRepository;
import com.volunteer.repository.UserRepository;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserRepository userRepository;
    

    @Autowired
    private EventRegistrationRepository registrationRepository;
    


    @Override
    public DashboardStatsDto getDashboardStats() {

        DashboardStatsDto dto = new DashboardStatsDto();

        dto.setTotalEvents(eventRepository.count());

        dto.setTotalVolunteers(
                userRepository.countByRole("VOLUNTEER"));

        dto.setPendingApplications(
                registrationRepository.count());

        dto.setUpcomingEvents(eventRepository.count());

        return dto;

    }
    
    @Override
    public List<RecentApplicationDto> getRecentApplications() {

        List<EventRegistration> registrations =
                registrationRepository.findTop5ByOrderByRegisteredAtDesc();

        List<RecentApplicationDto> result = new ArrayList<>();

        for (EventRegistration registration : registrations) {

            User user = userRepository
                    .findByEmail(registration.getEmailId())
                    .orElse(null);

            Event event = eventRepository
                    .findById(registration.getEventId())
                    .orElse(null);

            RecentApplicationDto dto = new RecentApplicationDto();

            if (user != null) {
                dto.setVolunteerName(user.getName());
                dto.setVolunteerEmail(user.getEmail());
            }

            if (event != null) {
                dto.setEventName(event.getEventName());
            }

            dto.setStatus(
                    registration.getCheckedIn()
                            ? "Checked In"
                            : "Registered"
            );

            result.add(dto);

        }

        return result;
    }
    
    @Override
    public List<DashboardChartDto> getChartData() {

        List<DashboardChartDto> chart = new ArrayList<>();

        LocalDate today = LocalDate.now();

        for(int i = 6; i >= 0; i--) {

            LocalDate date = today.minusDays(i);

            long count = registrationRepository
                    .findAll()
                    .stream()
                    .filter(r -> r.getRegisteredAt().toLocalDate().equals(date))
                    .count();

            chart.add(
                    new DashboardChartDto(
                            date.getDayOfWeek().name().substring(0,3),
                            count
                    )
            );

        }

        return chart;

    }
    
    @Override
    public long getNotificationCount() {

        return registrationRepository.count();

    }
    
    @Override
    public List<NotificationDto> getNotifications() {

        List<EventRegistration> registrations =
                registrationRepository.findTop5ByOrderByRegisteredAtDesc();

        List<NotificationDto> list = new ArrayList<>();

        for (EventRegistration registration : registrations) {

            User user = userRepository
                    .findByEmail(registration.getEmailId())
                    .orElse(null);

            Event event = eventRepository
                    .findById(registration.getEventId())
                    .orElse(null);

            if (user != null && event != null) {

                list.add(new NotificationDto(
                        user.getName() +
                        " registered for " +
                        event.getEventName(),
                        registration.getRegisteredAt()
                ));

            }

        }

        return list;
    }
    
    @Override
    public List<ActivityDto> getRecentActivities() {

        List<EventRegistration> registrations =
                registrationRepository.findTop5ByOrderByRegisteredAtDesc();

        List<ActivityDto> activities = new ArrayList<>();

        for (EventRegistration registration : registrations) {

            User user = userRepository
                    .findByEmail(registration.getEmailId())
                    .orElse(null);

            Event event = eventRepository
                    .findById(registration.getEventId())
                    .orElse(null);

            if (user != null && event != null) {

                ActivityDto dto = new ActivityDto();

                dto.setMessage(
                        user.getName() + " registered for " + event.getEventName()
                );

                dto.setType("REGISTER");

                dto.setTime(registration.getRegisteredAt());

                activities.add(dto);
            }
        }

        return activities;
    }

}
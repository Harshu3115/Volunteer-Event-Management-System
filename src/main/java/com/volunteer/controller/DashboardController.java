package com.volunteer.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.volunteer.dto.ActivityDto;
import com.volunteer.dto.DashboardChartDto;
import com.volunteer.dto.DashboardStatsDto;
import com.volunteer.dto.NotificationDto;
import com.volunteer.dto.RecentApplicationDto;
import com.volunteer.model.User;
import com.volunteer.repository.UserRepository;
import com.volunteer.service.DashboardService;
import java.security.Principal;

import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin("*")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;
    @Autowired
    private UserRepository userRepository;

    @GetMapping("/stats")
    public DashboardStatsDto getStats() {

        return dashboardService.getDashboardStats();

    }
    
    @GetMapping("/applications")
    public List<RecentApplicationDto> getRecentApplications() {

        return dashboardService.getRecentApplications();

    }
    
    @GetMapping("/chart")
    public List<DashboardChartDto> getChartData() {

        return dashboardService.getChartData();

    }
    
    @GetMapping("/notifications")
    public long getNotificationCount() {

        return dashboardService.getNotificationCount();

    }
    
    @GetMapping("/notifications/list")
    public List<NotificationDto> getNotifications() {

        return dashboardService.getNotifications();

    }
    

    @GetMapping("/activities")
    public List<ActivityDto> getActivities() {

        return dashboardService.getRecentActivities();

    }

}
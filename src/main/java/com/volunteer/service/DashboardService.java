package com.volunteer.service;

import java.util.List;

import java.util.List;

import com.volunteer.dto.ActivityDto;
import com.volunteer.dto.DashboardChartDto;
import com.volunteer.dto.DashboardStatsDto;
import com.volunteer.dto.NotificationDto;
import com.volunteer.dto.RecentApplicationDto;

public interface DashboardService {

    DashboardStatsDto getDashboardStats();
    List<RecentApplicationDto> getRecentApplications();
    List<DashboardChartDto> getChartData();
    long getNotificationCount();
    List<NotificationDto> getNotifications();
    List<ActivityDto> getRecentActivities();

}
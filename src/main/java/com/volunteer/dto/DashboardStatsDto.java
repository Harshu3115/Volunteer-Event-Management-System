package com.volunteer.dto;

public class DashboardStatsDto {

    private long totalEvents;
    private long totalVolunteers;
    private long pendingApplications;
    private long upcomingEvents;

    public DashboardStatsDto() {
    }

    public DashboardStatsDto(long totalEvents,
                             long totalVolunteers,
                             long pendingApplications,
                             long upcomingEvents) {

        this.totalEvents = totalEvents;
        this.totalVolunteers = totalVolunteers;
        this.pendingApplications = pendingApplications;
        this.upcomingEvents = upcomingEvents;
    }

    public long getTotalEvents() {
        return totalEvents;
    }

    public void setTotalEvents(long totalEvents) {
        this.totalEvents = totalEvents;
    }

    public long getTotalVolunteers() {
        return totalVolunteers;
    }

    public void setTotalVolunteers(long totalVolunteers) {
        this.totalVolunteers = totalVolunteers;
    }

    public long getPendingApplications() {
        return pendingApplications;
    }

    public void setPendingApplications(long pendingApplications) {
        this.pendingApplications = pendingApplications;
    }

    public long getUpcomingEvents() {
        return upcomingEvents;
    }

    public void setUpcomingEvents(long upcomingEvents) {
        this.upcomingEvents = upcomingEvents;
    }

}
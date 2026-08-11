package com.volunteer.dto;

public class DashboardResponse {

    private long totalEvents;
    private long totalRegistrations;
    private long upcomingEvents;
    private long completedEvents;

    public DashboardResponse() {
    }

    public DashboardResponse(long totalEvents,
                             long totalRegistrations,
                             long upcomingEvents,
                             long completedEvents) {
        this.totalEvents = totalEvents;
        this.totalRegistrations = totalRegistrations;
        this.upcomingEvents = upcomingEvents;
        this.completedEvents = completedEvents;
    }

    public long getTotalEvents() {
        return totalEvents;
    }

    public void setTotalEvents(long totalEvents) {
        this.totalEvents = totalEvents;
    }

    public long getTotalRegistrations() {
        return totalRegistrations;
    }

    public void setTotalRegistrations(long totalRegistrations) {
        this.totalRegistrations = totalRegistrations;
    }

    public long getUpcomingEvents() {
        return upcomingEvents;
    }

    public void setUpcomingEvents(long upcomingEvents) {
        this.upcomingEvents = upcomingEvents;
    }

    public long getCompletedEvents() {
        return completedEvents;
    }

    public void setCompletedEvents(long completedEvents) {
        this.completedEvents = completedEvents;
    }
}
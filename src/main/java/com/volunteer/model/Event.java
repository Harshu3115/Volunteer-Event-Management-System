package com.volunteer.model;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import jakarta.persistence.*;

@Entity
@Table(name = "events")
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long eventId;

    @Column(nullable = false)
    private String eventName;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private String address;

    @Column(nullable = false)
    private String city;

    @Column(nullable = false)
    private LocalDate eventStartDate;

    @Column(nullable = false)
    private LocalDate eventEndDate;

    @Column(nullable = false)
    private LocalTime eventTime;

    @Column(nullable = false)
    private Integer maxAllowedRegistrations;

    @Column(nullable = false)
    private Boolean registrationAllowed;

    @Column(nullable = false)
    private String organizerEmail;

    private String status;

    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
        status = "UPCOMING";
    }

	/**
	 * @return the eventId
	 */
	public Long getEventId() {
		return eventId;
	}

	/**
	 * @param eventId the eventId to set
	 */
	public void setEventId(Long eventId) {
		this.eventId = eventId;
	}

	/**
	 * @return the eventName
	 */
	public String getEventName() {
		return eventName;
	}

	/**
	 * @param eventName the eventName to set
	 */
	public void setEventName(String eventName) {
		this.eventName = eventName;
	}

	/**
	 * @return the description
	 */
	public String getDescription() {
		return description;
	}

	/**
	 * @param description the description to set
	 */
	public void setDescription(String description) {
		this.description = description;
	}

	/**
	 * @return the address
	 */
	public String getAddress() {
		return address;
	}

	/**
	 * @param address the address to set
	 */
	public void setAddress(String address) {
		this.address = address;
	}

	/**
	 * @return the city
	 */
	public String getCity() {
		return city;
	}

	/**
	 * @param city the city to set
	 */
	public void setCity(String city) {
		this.city = city;
	}

	/**
	 * @return the eventStartDate
	 */
	public LocalDate getEventStartDate() {
		return eventStartDate;
	}

	/**
	 * @param eventStartDate the eventStartDate to set
	 */
	public void setEventStartDate(LocalDate eventStartDate) {
		this.eventStartDate = eventStartDate;
	}

	/**
	 * @return the eventEndDate
	 */
	public LocalDate getEventEndDate() {
		return eventEndDate;
	}

	/**
	 * @param eventEndDate the eventEndDate to set
	 */
	public void setEventEndDate(LocalDate eventEndDate) {
		this.eventEndDate = eventEndDate;
	}

	/**
	 * @return the eventTime
	 */
	public LocalTime getEventTime() {
		return eventTime;
	}

	/**
	 * @param eventTime the eventTime to set
	 */
	public void setEventTime(LocalTime eventTime) {
		this.eventTime = eventTime;
	}

	/**
	 * @return the maxAllowedRegistrations
	 */
	public Integer getMaxAllowedRegistrations() {
		return maxAllowedRegistrations;
	}

	/**
	 * @param maxAllowedRegistrations the maxAllowedRegistrations to set
	 */
	public void setMaxAllowedRegistrations(Integer maxAllowedRegistrations) {
		this.maxAllowedRegistrations = maxAllowedRegistrations;
	}

	/**
	 * @return the registrationAllowed
	 */
	public Boolean getRegistrationAllowed() {
		return registrationAllowed;
	}

	/**
	 * @param registrationAllowed the registrationAllowed to set
	 */
	public void setRegistrationAllowed(Boolean registrationAllowed) {
		this.registrationAllowed = registrationAllowed;
	}

	/**
	 * @return the organizerEmail
	 */
	public String getOrganizerEmail() {
		return organizerEmail;
	}

	/**
	 * @param organizerEmail the organizerEmail to set
	 */
	public void setOrganizerEmail(String organizerEmail) {
		this.organizerEmail = organizerEmail;
	}

	/**
	 * @return the status
	 */
	public String getStatus() {
		return status;
	}

	/**
	 * @param status the status to set
	 */
	public void setStatus(String status) {
		this.status = status;
	}

	/**
	 * @return the createdAt
	 */
	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	/**
	 * @param createdAt the createdAt to set
	 */
	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

    // Generate Getters and Setters
    
    
    
}
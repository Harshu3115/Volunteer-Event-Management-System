package com.volunteer.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class EventRequest {

    private String eventName;
    private String description;
    private String address;
    private String city;
    private LocalDate eventStartDate;
    private LocalDate eventEndDate;
    private LocalTime eventTime;
    private Integer maxAllowedRegistrations;
    private Boolean registrationAllowed;
    private String status;
    
    
    // Generate Getters and Setters
    
    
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
	
	public String getStatus() {
	    return status;
	}

	public void setStatus(String status) {
	    this.status = status;
	}

}
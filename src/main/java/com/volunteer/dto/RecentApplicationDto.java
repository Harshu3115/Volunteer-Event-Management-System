package com.volunteer.dto;

public class RecentApplicationDto {

    private String volunteerName;
    private String volunteerEmail;
    private String eventName;
    private String status;

    public RecentApplicationDto() {
    }

    public RecentApplicationDto(String volunteerName,
                                String volunteerEmail,
                                String eventName,
                                String status) {
        this.volunteerName = volunteerName;
        this.volunteerEmail = volunteerEmail;
        this.eventName = eventName;
        this.status = status;
    }

	/**
	 * @return the volunteerName
	 */
	public String getVolunteerName() {
		return volunteerName;
	}

	/**
	 * @param volunteerName the volunteerName to set
	 */
	public void setVolunteerName(String volunteerName) {
		this.volunteerName = volunteerName;
	}

	/**
	 * @return the volunteerEmail
	 */
	public String getVolunteerEmail() {
		return volunteerEmail;
	}

	/**
	 * @param volunteerEmail the volunteerEmail to set
	 */
	public void setVolunteerEmail(String volunteerEmail) {
		this.volunteerEmail = volunteerEmail;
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

    // Getters & Setters
}
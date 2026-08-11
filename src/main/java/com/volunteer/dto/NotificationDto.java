package com.volunteer.dto;

import java.time.LocalDateTime;

public class NotificationDto {

    private String message;
    private LocalDateTime time;
    
    public NotificationDto() {}
	public NotificationDto(String message, LocalDateTime time) {
		super();
		this.message = message;
		this.time = time;
	}
	/**
	 * @return the message
	 */
	public String getMessage() {
		return message;
	}
	/**
	 * @param message the message to set
	 */
	public void setMessage(String message) {
		this.message = message;
	}
	/**
	 * @return the time
	 */
	public LocalDateTime getTime() {
		return time;
	}
	/**
	 * @param time the time to set
	 */
	public void setTime(LocalDateTime time) {
		this.time = time;
	}
	
	
    
    
    

    // Constructor
    // Getter & Setter

}
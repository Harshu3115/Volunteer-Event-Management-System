package com.volunteer.dto;

import java.time.LocalDateTime;

public class VolunteerDto {

    private Long id;

    private String name;

    private String email;

    private String phone;

    private String address;

    private String role;

    private Long registeredEvents;

    private LocalDateTime joinedDate;

	/**
	 * @return the id
	 */
	public Long getId() {
		return id;
	}

	/**
	 * @param id the id to set
	 */
	public void setId(Long id) {
		this.id = id;
	}

	/**
	 * @return the name
	 */
	public String getName() {
		return name;
	}

	/**
	 * @param name the name to set
	 */
	public void setName(String name) {
		this.name = name;
	}

	/**
	 * @return the email
	 */
	public String getEmail() {
		return email;
	}

	/**
	 * @param email the email to set
	 */
	public void setEmail(String email) {
		this.email = email;
	}

	/**
	 * @return the phone
	 */
	public String getPhone() {
		return phone;
	}

	/**
	 * @param phone the phone to set
	 */
	public void setPhone(String phone) {
		this.phone = phone;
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
	 * @return the role
	 */
	public String getRole() {
		return role;
	}

	/**
	 * @param role the role to set
	 */
	public void setRole(String role) {
		this.role = role;
	}

	/**
	 * @return the registeredEvents
	 */
	public Long getRegisteredEvents() {
		return registeredEvents;
	}

	/**
	 * @param registeredEvents the registeredEvents to set
	 */
	public void setRegisteredEvents(Long registeredEvents) {
		this.registeredEvents = registeredEvents;
	}

	/**
	 * @return the joinedDate
	 */
	public LocalDateTime getJoinedDate() {
		return joinedDate;
	}

	/**
	 * @param joinedDate the joinedDate to set
	 */
	public void setJoinedDate(LocalDateTime joinedDate) {
		this.joinedDate = joinedDate;
	}
    
    
    

}

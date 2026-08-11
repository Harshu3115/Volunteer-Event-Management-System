package com.volunteer.dto;

import java.time.LocalDateTime;

public class ActivityDto {

    private String message;
    private String type;
    private LocalDateTime time;

    public ActivityDto() {
    }

    public ActivityDto(String message, String type, LocalDateTime time) {
        this.message = message;
        this.type = type;
        this.time = time;
    }

    public String getMessage() {
        return message;
    }

    public String getType() {
        return type;
    }

    public LocalDateTime getTime() {
        return time;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public void setType(String type) {
        this.type = type;
    }

    public void setTime(LocalDateTime time) {
        this.time = time;
    }
}
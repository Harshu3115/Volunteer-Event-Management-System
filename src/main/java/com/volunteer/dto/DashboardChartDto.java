package com.volunteer.dto;

public class DashboardChartDto {

    private String day;
    private Long value;

    public DashboardChartDto() {
    }

    public DashboardChartDto(String day, Long value) {
        this.day = day;
        this.value = value;
    }

    public String getDay() {
        return day;
    }

    public void setDay(String day) {
        this.day = day;
    }

    public Long getValue() {
        return value;
    }

    public void setValue(Long value) {
        this.value = value;
    }

}
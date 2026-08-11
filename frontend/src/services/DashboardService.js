import API from "./Api";

export const getDashboardStats = () => {

    return API.get("/dashboard/stats");

};

export const getRecentApplications = () => {

    return API.get("/dashboard/applications");

};

export const getChartData = () => {

    return API.get("/dashboard/chart");

};

export const getNotificationCount = () => {

    return API.get("/dashboard/notifications");

};

export const getProfile = () => {
    return API.get("/users/profile");
};

export const updateProfile = (profile) => {
    return API.put("/users/profile", profile);
};


export const getNotifications = () => {

    return API.get("/dashboard/notifications/list");

};

export const getActivities = () => {

    return API.get("/dashboard/activities");

};

export const getUpcomingEvents = () => {
    return API.get("/events/upcoming");
};
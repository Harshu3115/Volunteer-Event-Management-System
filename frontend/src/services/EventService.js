import API from "./Api";

export const getUpcomingEvents = () => {
    return API.get("/events/upcoming");
};

export const getAllEvents = () => {
    return API.get("/events");
};

export const createEvent = (event) => {
    return API.post("/events", event);
};

export const deleteEvent = (id) => {
    return API.delete(`/events/${id}`);
};

export const getMyRegistrations = () => {

    return API.get("/events/my-registrations");

};

export const cancelRegistration = (eventId) => {

    return API.delete(`/events/cancel/${eventId}`);

};
// ADD THESE ↓↓↓

export const getEventById = (id) => {
    return API.get(`/events/${id}`);
};

export const updateEvent = (id, event) => {
    return API.put(`/events/${id}`, event);
};

export const registerEvent = (eventId) => {

    return API.post("/events/register", {
        eventId: eventId
    });

};

export const checkIn = (eventId) => {

    return API.post(`/events/${eventId}/checkin`);

};

export const submitFeedback = (feedback) => {

    return API.post("/events/feedback", feedback);

};

export const getFeedback = (eventId) => {
    return API.get(`/events/${eventId}/feedback`);
};
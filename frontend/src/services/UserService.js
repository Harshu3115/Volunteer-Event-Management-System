import API from "./Api";

export const getVolunteers = () => {

    return API.get("/users/volunteers");

};
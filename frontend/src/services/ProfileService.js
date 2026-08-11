import API from "./Api";

export const getProfile = () => {

    return API.get("/users/profile");

};

export const updateProfile = (profile) => {

    return API.put("/users/profile", profile);

};
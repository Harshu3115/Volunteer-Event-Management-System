import API from "./Api";

export const login = (data) => {

    return API.post("/users/login", data);

}

export const register = (data) => {

    return API.post("/users/register", data);

}
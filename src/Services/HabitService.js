import axios from "axios";

const API_URL = "http://localhost:8086/habits";

export const addhabit = (habit) => {
    return axios.post(API_URL, habit);
}

export const getAllHabits = () => {
    return axios.get(API_URL);
}

export const gethabitbyid = (id) => {
    return axios.get(API_URL + "/" + id);
}

export const updatehabit = (id, habit) => {
    return axios.put(API_URL + "/" + id, habit);
}

export const deletehabit = (id) => {
    return axios.delete(API_URL + "/" + id);
}
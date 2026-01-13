import axios from "axios"

export const getStudentsList = () => {
    return axios.get("https://jsonplaceholder.typicode.com/users");
}
export const postStudent = (data) => {
    return axios.post("https://jsonplaceholder.typicode.com/users", data);
}
export const putStudent = (id, data) => {
    return axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, data);
}
export const deleteStudent = (id) => {
    return axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
}
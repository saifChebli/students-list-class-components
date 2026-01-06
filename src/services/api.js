
const API_URL = "https://jsonplaceholder.typicode.com/users"


export const fetchStudents = () => {
    return fetch(API_URL).then(response => response.json())
}
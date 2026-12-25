import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/students'
const api = axios.create({ baseURL: BASE_URL, timeout: 10000 })

export const getStudents = () => api.get('').then((res) => res.data)
export const getStudentCount = () => api.get('/count').then((res) => res.data)
export const getStudentById = (id) => api.get(`/${id}`).then((res) => res.data)
export const createStudent = (student) => api.post('', student).then((res) => res.data)
export const updateStudent = (id, student) => api.put(`/${id}`, student).then((res) => res.data)
export const deleteStudent = (id) => api.delete(`/${id}`)

// Turns an Axios error into a readable message
export const getErrorMessage = (error, fallback) => {
  if (!error.response) return 'Cannot reach the server. Check that the backend is running.'
  return error.response.data?.message || `${fallback} (status ${error.response.status})`
}

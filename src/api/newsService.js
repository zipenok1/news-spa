import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

export const getCategories = async () => {
    return (await api.get('/categories')).data
}

export const getCategoriesId = async (id) => {
    return (await api.get(`/categories/${id}/news`)).data
}

export const getDetails = async (id) => {
    return (await api.get(`/details?id=${id}`)).data
}
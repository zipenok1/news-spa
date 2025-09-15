import axios from "axios"

const API_URL = 'https://testtask.sebbia.com/v1/news'

const api = axios.create({
    baseURL: API_URL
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
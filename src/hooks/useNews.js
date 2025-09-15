import { useQuery } from '@tanstack/react-query';
import { getCategories, getCategoriesId, getDetails } from '../api/newsService.js';

export const newsKeys = {
  all: ['news'],
  categories: () => [...newsKeys.all, 'categories'],
  categoryNews: (id) => [...newsKeys.all, 'category', id],
  details: (id) => [...newsKeys.all, 'details', id],
}

export const useCategories = () => {
    return useQuery({
      queryKey: newsKeys.categories(),
      queryFn: async () => {
        const response = await getCategories()
        return response.list
      },
      staleTime: 5 * 60 * 1000,
    })
}

export const useCategoryNews = (id) => {
    return useQuery({
      queryKey: newsKeys.categoryNews(id),
      queryFn: async () => {
        const response = await getCategoriesId(id)
        return response.list
      },
      enabled: !!id,
      staleTime: 2 * 60 * 1000,
    })
}

export const useNewsDetails = (id) => {
    return useQuery({
      queryKey: newsKeys.details(id),
      queryFn: async () => {
        const response = await getDetails(id)
        return response.news;
      },
      enabled: !!id,
    })
}
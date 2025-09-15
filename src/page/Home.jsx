import React from 'react'
import { useCategories } from '../hooks/useNews'
import { Link } from 'react-router-dom'

function Home() {
  const { data: categories, isLoading } = useCategories()

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  )
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Категории новостей</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories?.map(el => (
            <Link 
              to={`/news/${el.id}`}
              key={el.id}
              className="block bg-white rounded-lg shadow-md duration-300 p-6 hover:bg-blue-50 border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-800">
                {el.name}
              </h3>
              <p className="text-gray-600 mt-2">Посмотреть новости</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
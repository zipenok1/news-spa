import React from 'react'
import { useParams } from 'react-router-dom'
import { useNewsDetails } from '../hooks/useNews'

function NewsDetails() {
  const { id } = useParams()
  const { data: newsDetails, isLoading } = useNewsDetails(id)

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <button 
          onClick={() => window.history.back()}
          className="text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          Назад к новостям
        </button>
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{newsDetails.title}</h2>
            <p className="text-gray-600">{new Date(newsDetails.date).toLocaleDateString()}</p>
          </div>
          {newsDetails.shortDescription && (
            <div className="bg-blue-50 p-4 mb-6">
              <p className="text-lg text-gray-700">{newsDetails.shortDescription}</p>
            </div>
          )}
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {newsDetails.fullDescription}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewsDetails
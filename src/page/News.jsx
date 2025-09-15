import { Link, useParams } from 'react-router-dom'
import { useCategoryNews } from '../hooks/useNews'

function News() {
  const { id } = useParams()
  const { data: categoryNews, isLoading } = useCategoryNews(id)

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Новости категории</h2>
        <button 
          onClick={() => window.history.back()}
          className="text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          Назад к категориям
        </button>
        {categoryNews.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Новостей в этой категории пока нет</p>
          </div>
        ) : (
          <div className="space-y-6">
            {categoryNews.map(el => (
              <div key={el.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{el.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{el.shortDescription}</p>
                <p className="text-sm text-gray-500 mb-4">
                  Дата: {new Date(el.date).toLocaleDateString('ru-RU')}
                </p>
                
                <Link 
                  to={`/details/${el.id}`}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Читать подробнее
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default News
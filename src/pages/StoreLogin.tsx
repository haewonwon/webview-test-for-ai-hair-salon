import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const StoreLogin: React.FC = () => {
  const navigate = useNavigate()
  const { setCurrentStore } = useApp()
  const [storeCode, setStoreCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // 더미 매장 데이터
  const dummyStores = [
    {
      id: 'store1',
      name: '헤어살롱 강남점',
      address: '서울시 강남구 테헤란로 123',
      phone: '02-1234-5678'
    },
    {
      id: 'store2', 
      name: '헤어살롱 홍대점',
      address: '서울시 마포구 홍익로 456',
      phone: '02-2345-6789'
    }
  ]

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // 더미 로그인 로직 (실제로는 API 호출)
    setTimeout(() => {
      const store = dummyStores.find(s => s.id === storeCode) || dummyStores[0]
      setCurrentStore(store)
      setIsLoading(false)
      navigate('/designer')
    }, 1000)
  }

  const handleQuickLogin = (store: any) => {
    setCurrentStore(store)
    navigate('/designer')
  }

  return (
    <div className="min-h-screen p-5">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="bg-gradient-to-br from-primary-500 to-secondary-600 text-white p-8 text-center relative">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">AI 헤어 살롱</h1>
          <p className="text-lg md:text-xl opacity-90">매장 로그인</p>
        </div>

        <div className="p-8 md:p-12">
          <form onSubmit={handleLogin} className="mb-8">
            <div className="mb-6">
              <label htmlFor="storeCode" className="block text-sm font-semibold text-gray-700 mb-2">
                매장 코드
              </label>
              <input
                type="text"
                id="storeCode"
                value={storeCode}
                onChange={(e) => setStoreCode(e.target.value)}
                placeholder="매장 코드를 입력하세요"
                required
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-base focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-primary-500 to-secondary-600 text-white py-4 px-8 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              disabled={isLoading}
            >
              {isLoading ? '로그인 중...' : '로그인'}
            </button>
          </form>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">빠른 로그인</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {dummyStores.map((store) => (
                <div 
                  key={store.id} 
                  className="bg-gray-50 p-6 rounded-xl cursor-pointer transition-all duration-300 border-2 border-transparent hover:border-primary-500 hover:bg-gray-100 hover:-translate-y-1 hover:shadow-lg"
                  onClick={() => handleQuickLogin(store)}
                >
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{store.name}</h4>
                  <p className="text-gray-600 text-sm mb-1">{store.address}</p>
                  <p className="text-gray-600 text-sm">{store.phone}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4">주요 기능</h3>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                24시간 로그인 유지
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                여러 기기 동시 로그인
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                고객 관리 시스템
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                AI 헤어 스타일 추천
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoreLogin

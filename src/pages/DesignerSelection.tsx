import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const DesignerSelection: React.FC = () => {
  const navigate = useNavigate()
  const { currentStore, setSelectedDesigner } = useApp()
  const [selectedDesignerId, setSelectedDesignerId] = useState<string>('')

  // 더미 디자이너 데이터
  const designers = [
    {
      id: 'designer1',
      name: '김헤어',
      specialty: '커트 & 펌',
      experience: 8,
      rating: 4.8,
      image: 'https://via.placeholder.com/150x150/FF6B6B/FFFFFF?text=김헤어'
    },
    {
      id: 'designer2',
      name: '이스타일',
      specialty: '컬러링',
      experience: 5,
      rating: 4.9,
      image: 'https://via.placeholder.com/150x150/4ECDC4/FFFFFF?text=이스타일'
    },
    {
      id: 'designer3',
      name: '박디자인',
      specialty: '펌 & 스타일링',
      experience: 12,
      rating: 4.7,
      image: 'https://via.placeholder.com/150x150/45B7D1/FFFFFF?text=박디자인'
    },
    {
      id: 'designer4',
      name: '최아름',
      specialty: '헤어 메이크업',
      experience: 6,
      rating: 4.9,
      image: 'https://via.placeholder.com/150x150/96CEB4/FFFFFF?text=최아름'
    }
  ]

  const handleDesignerSelect = (designerId: string) => {
    setSelectedDesignerId(designerId)
  }

  const handleNext = () => {
    if (selectedDesignerId) {
      const designer = designers.find(d => d.id === selectedDesignerId)
      if (designer) {
        setSelectedDesigner(designer)
        navigate('/customer-login')
      }
    }
  }

  const handleBack = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen p-5">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="bg-gradient-to-br from-primary-500 to-secondary-600 text-white p-8 text-center relative">
          <button 
            className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl transition-all duration-300"
            onClick={handleBack}
          >
            ← 뒤로
          </button>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">디자이너 선택</h1>
          <p className="text-lg opacity-90">{currentStore?.name}</p>
        </div>

        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
            {designers.map((designer) => (
              <div
                key={designer.id}
                className={`relative bg-white border-2 rounded-2xl p-6 cursor-pointer transition-all duration-300 overflow-hidden ${
                  selectedDesignerId === designer.id 
                    ? 'border-primary-500 bg-gradient-to-br from-primary-50 to-secondary-50 shadow-lg transform -translate-y-1' 
                    : 'border-gray-200 hover:border-primary-500 hover:shadow-lg hover:-translate-y-1'
                }`}
                onClick={() => handleDesignerSelect(designer.id)}
              >
                <div className="text-center mb-4">
                  <img 
                    src={designer.image} 
                    alt={designer.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-3"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{designer.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{designer.specialty}</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{designer.experience}년 경력</span>
                    <span>⭐ {designer.rating}</span>
                  </div>
                </div>
                {selectedDesignerId === designer.id && (
                  <div className="absolute top-4 right-4 bg-primary-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                    ✓
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white py-4 px-12 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              onClick={handleNext}
              disabled={!selectedDesignerId}
            >
              선택 완료
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DesignerSelection

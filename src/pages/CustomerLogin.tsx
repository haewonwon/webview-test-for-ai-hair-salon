import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const CustomerLogin: React.FC = () => {
  const navigate = useNavigate()
  const { selectedDesigner, setCurrentCustomer, setCurrentSession } = useApp()
  const [isLoading, setIsLoading] = useState(false)
  const [loginMethod, setLoginMethod] = useState<'kakao' | 'phone' | null>(null)

  // 더미 고객 데이터
  const existingCustomers = [
    {
      id: 'customer1',
      name: '김고객',
      phone: '010-1234-5678',
      isNew: false,
      previousVisits: 3
    },
    {
      id: 'customer2',
      name: '이고객',
      phone: '010-2345-6789',
      isNew: false,
      previousVisits: 1
    }
  ]

  const handleKakaoLogin = async () => {
    setIsLoading(true)
    setLoginMethod('kakao')
    
    // 더미 카카오 로그인 로직
    setTimeout(() => {
      // 카카오 로그인 성공 시 기존 고객인지 확인
      const existingCustomer = existingCustomers[0] // 더미로 첫 번째 고객 선택
      setCurrentCustomer(existingCustomer)
      
      // 새로운 세션 생성
      const newSession = {
        id: `session_${Date.now()}`,
        storeId: 'store1',
        designerId: selectedDesigner?.id || '',
        customerId: existingCustomer.id,
        status: 'pending' as const
      }
      setCurrentSession(newSession)
      
      setIsLoading(false)
      navigate('/before-photo')
    }, 1500)
  }

  const handlePhoneLogin = () => {
    setLoginMethod('phone')
    // 전화번호 입력 모달이나 페이지로 이동
    const phoneNumber = prompt('전화번호를 입력하세요 (예: 010-1234-5678):')
    if (phoneNumber) {
      const existingCustomer = existingCustomers.find(c => c.phone === phoneNumber)
      if (existingCustomer) {
        setCurrentCustomer(existingCustomer)
        const newSession = {
          id: `session_${Date.now()}`,
          storeId: 'store1',
          designerId: selectedDesigner?.id || '',
          customerId: existingCustomer.id,
          status: 'pending' as const
        }
        setCurrentSession(newSession)
        navigate('/before-photo')
      } else {
        // 신규 고객 등록
        const newCustomer = {
          id: `customer_${Date.now()}`,
          name: '신규고객',
          phone: phoneNumber,
          isNew: true
        }
        setCurrentCustomer(newCustomer)
        const newSession = {
          id: `session_${Date.now()}`,
          storeId: 'store1',
          designerId: selectedDesigner?.id || '',
          customerId: newCustomer.id,
          status: 'pending' as const
        }
        setCurrentSession(newSession)
        navigate('/before-photo')
      }
    }
  }

  const handleBack = () => {
    navigate('/designer')
  }

  return (
    <div className="min-h-screen p-5">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="bg-gradient-to-br from-primary-500 to-secondary-600 text-white p-8 text-center relative">
          <button 
            className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl transition-all duration-300"
            onClick={handleBack}
          >
            ← 뒤로
          </button>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">고객 로그인</h1>
          <p className="text-lg opacity-90">디자이너: {selectedDesigner?.name}</p>
        </div>

        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div 
              className="bg-white border-2 border-yellow-400 rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 hover:border-yellow-500 hover:bg-yellow-50 hover:-translate-y-1 hover:shadow-lg"
              onClick={handleKakaoLogin}
            >
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">카카오 싱크 로그인</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                간편하게 로그인하고<br/>기존 기록을 확인하세요
              </p>
              {isLoading && loginMethod === 'kakao' && (
                <div className="text-primary-500 font-semibold">로그인 중...</div>
              )}
            </div>

            <div 
              className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 hover:border-primary-500 hover:shadow-lg hover:-translate-y-1"
              onClick={handlePhoneLogin}
            >
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">전화번호 로그인</h3>
              <p className="text-gray-600 leading-relaxed">
                전화번호로<br/>간단하게 로그인하세요
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">기존 고객 정보</h3>
            <div className="grid gap-4">
              {existingCustomers.map((customer) => (
                <div key={customer.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800">{customer.name}</h4>
                      <p className="text-gray-600 text-sm">{customer.phone}</p>
                    </div>
                    <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      방문 {customer.previousVisits}회
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4">로그인 후 이용 가능한 서비스</h3>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                AI 헤어 스타일 추천
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                시술 전후 사진 비교
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                개인별 시술 기록 관리
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                디자이너 추천 스타일
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerLogin

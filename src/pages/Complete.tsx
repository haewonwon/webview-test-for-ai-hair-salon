import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Complete: React.FC = () => {
  const navigate = useNavigate();
  const { currentCustomer, selectedDesigner } = useApp();

  const handleNewSession = () => {
    // 새로운 세션 시작
    navigate('/designer');
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen p-5">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="bg-gradient-to-br from-primary-500 to-secondary-600 text-white p-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">시술 완료</h1>
          <p className="text-lg opacity-90">
            고객: {currentCustomer?.name} | 디자이너: {selectedDesigner?.name}
          </p>
        </div>

        <div className="p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              시술이 성공적으로 완료되었습니다!
            </h2>
            <p className="text-gray-600 text-lg">모든 데이터가 자동으로 저장되었습니다</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">시술 요약</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-700">고객명:</span>
                <span className="text-gray-600">{currentCustomer?.name}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-700">디자이너:</span>
                <span className="text-gray-600">{selectedDesigner?.name}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-700">시술 스타일:</span>
                <span className="text-gray-600">우아한 레이어드 컷</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-700">시술 시간:</span>
                <span className="text-gray-600">45분</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="font-semibold text-gray-700">완료 시간:</span>
                <span className="text-gray-600">{new Date().toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Before & After</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="text-center">
                <img
                  src="https://via.placeholder.com/200x250/FF6B6B/FFFFFF?text=Before"
                  alt="Before"
                  className="w-40 h-50 object-cover rounded-xl shadow-lg mx-auto mb-2"
                />
                <p className="font-semibold text-gray-800">Before</p>
              </div>
              <div className="text-3xl text-primary-500 font-bold">→</div>
              <div className="text-center">
                <img
                  src="https://via.placeholder.com/200x250/4ECDC4/FFFFFF?text=After"
                  alt="After"
                  className="w-40 h-50 object-cover rounded-xl shadow-lg mx-auto mb-2"
                />
                <p className="font-semibold text-gray-800">After</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">자동 저장 완료</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex flex-col items-center p-4 bg-white rounded-xl">
                <span className="text-2xl mb-2">📸</span>
                <span className="text-sm font-medium text-gray-700">Before/After 사진</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded-xl">
                <span className="text-2xl mb-2">🤖</span>
                <span className="text-sm font-medium text-gray-700">AI 추천 기록</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded-xl">
                <span className="text-2xl mb-2">✂️</span>
                <span className="text-sm font-medium text-gray-700">시술 메모</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded-xl">
                <span className="text-2xl mb-2">👤</span>
                <span className="text-sm font-medium text-gray-700">고객 정보</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">다음 단계</h3>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                고객 정보가 자동으로 저장되었습니다
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                시술 기록이 고객 프로필에 추가되었습니다
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                AI 추천 데이터가 학습에 활용됩니다
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                다음 방문 시 개인화된 추천을 받을 수 있습니다
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              className="bg-gray-100 text-gray-700 border-2 border-gray-300 py-3 px-8 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300"
              onClick={handleNewSession}
            >
              새로운 시술 시작
            </button>
            <button
              className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white py-3 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              onClick={handleBackToHome}
            >
              홈으로 돌아가기
            </button>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div
                className="bg-gradient-to-r from-primary-500 to-secondary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: '100%' }}
              ></div>
            </div>
            <p className="text-gray-600 text-sm text-center">
              완료: 모든 단계가 성공적으로 완료되었습니다
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Complete;

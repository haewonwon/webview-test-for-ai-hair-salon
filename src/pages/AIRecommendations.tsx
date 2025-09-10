import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const AIRecommendations: React.FC = () => {
  const navigate = useNavigate();
  const { currentCustomer, selectedDesigner, updateSession } = useApp();
  const [selectedRecommendation, setSelectedRecommendation] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(true);

  // 더미 AI 추천 데이터
  const aiRecommendations = [
    {
      id: 'rec1',
      title: '우아한 레이어드 컷',
      description: '얼굴형에 맞는 레이어드 컷으로 볼륨감을 살린 스타일',
      features: ['레이어드 컷', '사이드 뱅', '볼륨 스타일링'],
      image: 'https://via.placeholder.com/300x400/FF6B6B/FFFFFF?text=Style+1',
      confidence: 95,
    },
    {
      id: 'rec2',
      title: '모던 보브 컷',
      description: '트렌디하면서도 실용적인 보브 컷 스타일',
      features: ['보브 컷', '앞머리', '텍스처링'],
      image: 'https://via.placeholder.com/300x400/4ECDC4/FFFFFF?text=Style+2',
      confidence: 88,
    },
    {
      id: 'rec3',
      title: '내추럴 롱 레이어',
      description: '자연스러운 롱 헤어에 레이어를 더한 스타일',
      features: ['롱 레이어', '내추럴 컬', '사이드 파팅'],
      image: 'https://via.placeholder.com/300x400/45B7D1/FFFFFF?text=Style+3',
      confidence: 92,
    },
  ];

  React.useEffect(() => {
    // AI 추천 생성 시뮬레이션
    const timer = setTimeout(() => {
      setIsGenerating(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleRecommendationSelect = (recId: string) => {
    setSelectedRecommendation(recId);
  };

  const handleNext = () => {
    if (selectedRecommendation) {
      updateSession({
        aiRecommendations: aiRecommendations.map((r) => r.id),
        selectedStyle: selectedRecommendation,
      });
      navigate('/treatment');
    }
  };

  const handleBack = () => {
    navigate('/designer-prompt');
  };

  if (isGenerating) {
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
            <h1 className="text-3xl md:text-4xl font-bold mb-2">AI 스타일 추천</h1>
            <p className="text-lg opacity-90">
              고객: {currentCustomer?.name} | 디자이너: {selectedDesigner?.name}
            </p>
          </div>

          <div className="p-20 text-center">
            <div className="w-16 h-16 border-4 border-gray-200 border-t-primary-500 rounded-full animate-spin mx-auto mb-8"></div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              AI가 최적의 스타일을 분석하고 있습니다...
            </h3>
            <p className="text-gray-600 leading-relaxed">
              고객님의 얼굴형과 선호도를 바탕으로
              <br />
              3가지 스타일을 추천해드립니다
            </p>
          </div>
        </div>
      </div>
    );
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
          <h1 className="text-3xl md:text-4xl font-bold mb-2">AI 스타일 추천</h1>
          <p className="text-lg opacity-90">
            고객: {currentCustomer?.name} | 디자이너: {selectedDesigner?.name}
          </p>
        </div>

        <div className="p-8 md:p-12">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">추천 스타일 3종</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiRecommendations.map((rec) => (
                <div
                  key={rec.id}
                  className={`relative bg-white border-2 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${
                    selectedRecommendation === rec.id
                      ? 'border-primary-500 bg-gradient-to-br from-primary-50 to-secondary-50 shadow-lg transform -translate-y-1'
                      : 'border-gray-200 hover:border-primary-500 hover:shadow-lg hover:-translate-y-1'
                  }`}
                  onClick={() => handleRecommendationSelect(rec.id)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={rec.image} alt={rec.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3 bg-primary-500/90 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {rec.confidence}% 추천
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">{rec.title}</h4>
                    <p className="text-gray-600 text-sm mb-4">{rec.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {rec.features.map((feature, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded-lg text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  {selectedRecommendation === rec.id && (
                    <div className="absolute top-4 right-4 bg-primary-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      ✓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">🤖 AI 분석 결과</h3>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-700">
                <span className="text-primary-500 mr-2">•</span>
                얼굴형: 계란형 (가장 추천)
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-primary-500 mr-2">•</span>
                헤어 텍스처: 직모 (볼륨 스타일링 추천)
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-primary-500 mr-2">•</span>
                선호 스타일: 내추럴 + 트렌디
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-primary-500 mr-2">•</span>
                추천 이유: 고객님의 얼굴형에 가장 잘 어울리는 스타일
              </li>
            </ul>
          </div>

          <div className="text-center mb-8">
            <button
              className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white py-4 px-12 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              onClick={handleNext}
              disabled={!selectedRecommendation}
            >
              선택한 스타일로 시술 시작
            </button>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div
                className="bg-gradient-to-r from-primary-500 to-secondary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: '70%' }}
              ></div>
            </div>
            <p className="text-gray-600 text-sm text-center">3단계: AI 스타일 추천</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendations;

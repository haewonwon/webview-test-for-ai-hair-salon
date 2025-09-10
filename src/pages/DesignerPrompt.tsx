import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const DesignerPrompt: React.FC = () => {
  const navigate = useNavigate();
  const { currentCustomer, selectedDesigner, updateSession } = useApp();
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');

  const styleOptions = [
    { id: 'elegant', name: '우아한 스타일', description: '클래식하고 세련된 느낌' },
    { id: 'trendy', name: '트렌디한 스타일', description: '최신 유행을 반영한 스타일' },
    { id: 'natural', name: '내추럴 스타일', description: '자연스럽고 편안한 느낌' },
    { id: 'bold', name: '볼드한 스타일', description: '강렬하고 개성있는 스타일' },
    { id: 'romantic', name: '로맨틱 스타일', description: '부드럽고 로맨틱한 느낌' },
  ];

  const handleStyleSelect = (styleId: string) => {
    setSelectedStyle(styleId);
  };

  const handleNext = () => {
    if (prompt.trim() || selectedStyle) {
      updateSession({
        designerPrompt: prompt.trim(),
        selectedStyle: selectedStyle,
      });
      navigate('/ai-recommendations');
    }
  };

  const handleBack = () => {
    navigate('/before-photo');
  };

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
          <h1 className="text-3xl md:text-4xl font-bold mb-2">디자이너 프롬프트</h1>
          <p className="text-lg opacity-90">
            고객: {currentCustomer?.name} | 디자이너: {selectedDesigner?.name}
          </p>
        </div>

        <div className="p-8 md:p-12">
          <div className="mb-8">
            <div className="mb-6">
              <label htmlFor="prompt" className="block text-sm font-semibold text-gray-700 mb-2">
                원하는 스타일에 대해 설명해주세요
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="예: 어깨 길이로 자르고, 앞머리는 시스루뱅으로, 전체적으로 볼륨감 있게..."
                rows={4}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-base focus:outline-none focus:border-primary-500 transition-colors resize-vertical min-h-[120px]"
              />
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-bold text-gray-800 mb-6">빠른 스타일 선택</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {styleOptions.map((style) => (
                  <div
                    key={style.id}
                    className={`relative bg-gray-50 border-2 rounded-xl p-5 cursor-pointer transition-all duration-300 ${
                      selectedStyle === style.id
                        ? 'border-primary-500 bg-gradient-to-br from-primary-50 to-secondary-50'
                        : 'border-gray-200 hover:border-primary-500 hover:bg-white'
                    }`}
                    onClick={() => handleStyleSelect(style.id)}
                  >
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">{style.name}</h4>
                    <p className="text-gray-600 text-sm">{style.description}</p>
                    {selectedStyle === style.id && (
                      <div className="absolute top-4 right-4 bg-primary-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-sm">
                        ✓
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">💡 디자이너 팁</h3>
            <ul className="space-y-2">
              <li className="flex items-start text-gray-700">
                <span className="text-primary-500 mr-2">•</span>
                고객의 얼굴형과 스타일을 고려한 추천을 받을 수 있습니다
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-primary-500 mr-2">•</span>
                AI가 3가지 스타일을 추천해드립니다
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-primary-500 mr-2">•</span>각 스타일의 특징과 예상 결과를 미리
                확인할 수 있습니다
              </li>
            </ul>
          </div>

          <div className="text-center mb-8">
            <button
              className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white py-4 px-12 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              onClick={handleNext}
              disabled={!prompt.trim() && !selectedStyle}
            >
              AI 추천 받기
            </button>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div
                className="bg-gradient-to-r from-primary-500 to-secondary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: '50%' }}
              ></div>
            </div>
            <p className="text-gray-600 text-sm text-center">2단계: 디자이너 프롬프트 입력</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignerPrompt;

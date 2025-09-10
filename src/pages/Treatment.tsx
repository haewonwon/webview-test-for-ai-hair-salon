import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Treatment: React.FC = () => {
  const navigate = useNavigate();
  const { currentCustomer, selectedDesigner, updateSession } = useApp();
  const [treatmentNotes, setTreatmentNotes] = useState('');
  const [isTreatmentComplete, setIsTreatmentComplete] = useState(false);
  // const [startTime] = useState(new Date())

  // const handleStartTreatment = () => {
  //   updateSession({
  //     status: 'in_progress',
  //     startTime: startTime
  //   })
  // }

  const handleCompleteTreatment = () => {
    setIsTreatmentComplete(true);
    updateSession({
      status: 'completed',
      treatmentNotes: treatmentNotes,
      endTime: new Date(),
    });
  };

  const handleNext = () => {
    navigate('/after-photo');
  };

  const handleBack = () => {
    navigate('/ai-recommendations');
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
          <h1 className="text-3xl md:text-4xl font-bold mb-2">시술 진행</h1>
          <p className="text-lg opacity-90">
            고객: {currentCustomer?.name} | 디자이너: {selectedDesigner?.name}
          </p>
        </div>

        <div className="p-8 md:p-12">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">선택된 스타일</h3>
            <div className="bg-gray-50 p-6 rounded-xl flex flex-col md:flex-row gap-6 items-center">
              <img
                src="https://via.placeholder.com/200x250/FF6B6B/FFFFFF?text=Selected+Style"
                alt="Selected Style"
                className="w-32 h-40 object-cover rounded-xl"
              />
              <div className="text-center md:text-left">
                <h4 className="text-xl font-semibold text-gray-800 mb-2">우아한 레이어드 컷</h4>
                <p className="text-gray-600">얼굴형에 맞는 레이어드 컷으로 볼륨감을 살린 스타일</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">시술 단계</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-green-50 border-2 border-green-200 rounded-xl">
                <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">상담 및 디자인</h4>
                  <p className="text-gray-600 text-sm">고객과 상담 후 최적의 디자인 결정</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-green-50 border-2 border-green-200 rounded-xl">
                <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">세척 및 전처리</h4>
                  <p className="text-gray-600 text-sm">머리카락 세척 및 시술 전 준비</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl">
                <div className="w-10 h-10 bg-yellow-500 text-gray-800 rounded-full flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">커트 및 스타일링</h4>
                  <p className="text-gray-600 text-sm">AI 추천 스타일에 따라 시술 진행</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 border-2 border-gray-200 rounded-xl">
                <div className="w-10 h-10 bg-gray-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  4
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">완성 및 마무리</h4>
                  <p className="text-gray-600 text-sm">스타일링 완료 및 마무리 작업</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">시술 메모</h3>
            <textarea
              value={treatmentNotes}
              onChange={(e) => setTreatmentNotes(e.target.value)}
              placeholder="시술 과정에서 특이사항이나 메모를 기록해주세요..."
              rows={4}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-base focus:outline-none focus:border-primary-500 transition-colors resize-vertical min-h-[100px]"
            />
          </div>

          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">시술 시간</h3>
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl font-bold text-primary-500">45분</span>
              <span className="text-gray-600 text-sm">경과</span>
            </div>
          </div>

          <div className="text-center mb-8">
            {!isTreatmentComplete ? (
              <button
                className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white py-4 px-12 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
                onClick={handleCompleteTreatment}
              >
                시술 완료
              </button>
            ) : (
              <div className="bg-green-50 p-8 rounded-2xl border-2 border-green-200">
                <h3 className="text-2xl font-bold text-green-800 mb-2">
                  ✅ 시술이 완료되었습니다!
                </h3>
                <p className="text-green-700 mb-6">이제 After 사진을 촬영해주세요</p>
                <button
                  className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white py-3 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
                  onClick={handleNext}
                >
                  After 사진 촬영
                </button>
              </div>
            )}
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div
                className="bg-gradient-to-r from-primary-500 to-secondary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: '85%' }}
              ></div>
            </div>
            <p className="text-gray-600 text-sm text-center">4단계: 시술 진행</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Treatment;

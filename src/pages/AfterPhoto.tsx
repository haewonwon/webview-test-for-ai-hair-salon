import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const AfterPhoto: React.FC = () => {
  const navigate = useNavigate();
  const { currentCustomer, selectedDesigner, updateSession } = useApp();
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  const handleTakePhoto = async () => {
    setIsCapturing(true);

    // 더미 카메라 촬영 로직 (실제로는 Capacitor Camera API 사용)
    setTimeout(() => {
      // 더미 사진 URL 생성
      const dummyPhotoUrl = `https://via.placeholder.com/400x600/4ECDC4/FFFFFF?text=After+Photo+${Date.now()}`;
      setCapturedPhoto(dummyPhotoUrl);
      updateSession({ afterPhoto: dummyPhotoUrl });
      setIsCapturing(false);
    }, 2000);
  };

  const handleRetakePhoto = () => {
    setCapturedPhoto(null);
  };

  const handleNext = () => {
    if (capturedPhoto) {
      navigate('/complete');
    }
  };

  const handleBack = () => {
    navigate('/treatment');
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
          <h1 className="text-3xl md:text-4xl font-bold mb-2">After 사진 촬영</h1>
          <p className="text-lg opacity-90">
            고객: {currentCustomer?.name} | 디자이너: {selectedDesigner?.name}
          </p>
        </div>

        <div className="p-8 md:p-12 text-center">
          <div className="mb-8">
            {capturedPhoto ? (
              <div className="space-y-6">
                <img
                  src={capturedPhoto}
                  alt="After Photo"
                  className="max-w-full h-auto rounded-2xl shadow-2xl mx-auto"
                />
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    className="bg-gray-100 text-gray-700 border-2 border-gray-300 py-3 px-8 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300"
                    onClick={handleRetakePhoto}
                  >
                    다시 촬영
                  </button>
                  <button
                    className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white py-3 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
                    onClick={handleNext}
                  >
                    완료
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-12 md:p-16 mb-8">
                <div className="text-6xl mb-6">📷</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  시술 완료 사진을 촬영해주세요
                </h3>
                <p className="text-gray-600 mb-8">시술 후 모습을 촬영합니다</p>
                <button
                  className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white py-4 px-12 rounded-3xl text-xl font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                  onClick={handleTakePhoto}
                  disabled={isCapturing}
                >
                  {isCapturing ? '촬영 중...' : '사진 촬영'}
                </button>
              </div>
            )}
          </div>

          <div className="bg-gray-50 p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Before & After 미리보기</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <div className="text-center">
                <img
                  src="https://via.placeholder.com/150x200/FF6B6B/FFFFFF?text=Before"
                  alt="Before"
                  className="w-32 h-40 object-cover rounded-xl shadow-lg mx-auto mb-2"
                />
                <p className="font-semibold text-gray-800">Before</p>
              </div>
              <div className="text-3xl text-primary-500 font-bold">→</div>
              <div className="text-center">
                <img
                  src={
                    capturedPhoto || 'https://via.placeholder.com/150x200/4ECDC4/FFFFFF?text=After'
                  }
                  alt="After"
                  className="w-32 h-40 object-cover rounded-xl shadow-lg mx-auto mb-2"
                />
                <p className="font-semibold text-gray-800">After</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">촬영 가이드라인</h3>
            <ul className="space-y-2 text-left max-w-md mx-auto">
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                Before 사진과 같은 각도로 촬영해주세요
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                충분한 조명에서 촬영해주세요
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                시술 결과가 잘 보이도록 촬영해주세요
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-2">✅</span>
                정면을 향해 촬영해주세요
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div
                className="bg-gradient-to-r from-primary-500 to-secondary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: '95%' }}
              ></div>
            </div>
            <p className="text-gray-600 text-sm">5단계: After 사진 촬영</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AfterPhoto;

import React from 'react';

interface WelcomePageProps {
  onStart: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="max-w-lg md:max-w-2xl w-full bg-white rounded-2xl shadow-lg p-3 md:p-6 my-8">
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            SCL-90症状自评量表
          </h1>
          <p className="text-base md:text-lg text-gray-600 mb-6">
            国际通用心理健康筛查工具
          </p>
        </div>

        <div className="space-y-4 text-gray-700">
          <p className="text-sm md:text-base text-center">
            通过90道题目评估您近期的心理状态和情绪倾向，涵盖9个重要维度。
          </p>

          <div className="bg-blue-50 rounded-xl p-4">
            <h2 className="text-lg md:text-xl font-semibold mb-3 text-gray-800 text-center">评分标准</h2>
            <div className="flex flex-nowrap gap-1 justify-center mb-3 overflow-x-auto">
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-lg font-medium text-[10px] md:text-xs whitespace-nowrap">1=完全没有</span>
              <span className="px-2 py-1 bg-green-50 text-green-800 rounded-lg font-medium text-[10px] md:text-xs whitespace-nowrap">2=轻度</span>
              <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-lg font-medium text-[10px] md:text-xs whitespace-nowrap">3=中度</span>
              <span className="px-2 py-1 bg-pink-100 text-pink-800 rounded-lg font-medium text-[10px] md:text-xs whitespace-nowrap">4=偏重</span>
              <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-lg font-medium text-[10px] md:text-xs whitespace-nowrap">5=严重</span>
            </div>
            <p className="text-xs md:text-sm text-gray-600 text-center">
              根据最近1周内的实际感受选择，无需过度思考
            </p>
          </div>

          <div className="bg-yellow-50 rounded-xl p-3 text-center">
            <p className="text-xs md:text-sm text-gray-700">
              <span className="font-semibold">重要提示：</span>
              本测试仅作为参考工具，不能替代专业诊断。
            </p>
          </div>

          <div className="text-center">
            <p className="text-xs md:text-sm text-gray-600">
              预计耗时：15-20分钟（请确保环境安静）
            </p>
          </div>
        </div>

        <div className="mt-4">
          <button
            onClick={onStart}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl shadow-md transition-colors"
          >
            开始测试
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
import React from 'react';
import { factorExplanations } from '../data/questions';
import type { TestResults, FactorResult } from '../types';

const ResultsPage: React.FC<{ results: TestResults; onReset: () => void }> = ({ results, onReset }) => {

  if (!results) return <div>Loading...</div>;

  const getConditionColor = (status: string) => {
    switch (status) {
      case '有点':
        return 'bg-green-100 text-green-800';
      case '轻微':
        return 'bg-green-50 text-green-800';
      case '中度':
        return 'bg-orange-100 text-orange-800';
      case '重度':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-blue-100 py-8 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">SCL-90症状自评量表</h1>
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-1 bg-blue-500 mr-2"></div>
            <p className="text-sm text-gray-600">测试结果仅供参考，不作诊断使用</p>
            <div className="w-12 h-1 bg-blue-500 ml-2"></div>
          </div>
        </div>

        {/* Total Score */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 md:p-6 mb-8 text-white">
          <div className="text-center">
            <p className="text-xs md:text-sm mb-1">您的SCL-90总分</p>
            <p className="text-3xl md:text-5xl font-bold">{results.totalScore}</p>
            <p className="text-xs md:text-sm mt-2">单项平均分：{results.averageScore.toFixed(1)}</p>
          </div>
        </div>

        {/* Factor Scores Table */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">各因子得分及测试情况</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">因子名称</th>
                  <th className="px-4 py-3 text-center text-sm font-medium text-gray-500">总分</th>
                  <th className="px-4 py-3 text-center text-sm font-medium text-gray-500">平均分</th>
                  <th className="px-4 py-3 text-center text-sm font-medium text-gray-500">测试情况</th>
                </tr>
              </thead>
              <tbody>
                {results.factorResults.map((factor: FactorResult, index: number) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-left text-sm font-medium text-gray-700">{factor.name}</td>
                    <td className="px-4 py-3 text-center text-sm text-gray-600">{factor.totalScore}</td>
                    <td className="px-4 py-3 text-center text-sm text-gray-600">{factor.averageScore.toFixed(1)}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getConditionColor(factor.status)}`}>
                        {factor.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Factor Explanations */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">因子解释说明</h2>
          <div className="space-y-6">
            {results.factorResults.map((factor: FactorResult, index: number) => (
              <div key={index} className="border-l-4 border-blue-500 pl-4">
                <div className="flex items-center mb-2">
                  <h3 className="text-lg font-medium text-gray-800">{factor.name}</h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getConditionColor(factor.status)} ml-2`}>
                    {factor.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{factorExplanations[factor.name]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Result Interpretation */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">结果解释</h2>
          <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
            <p>请用从容的心态来看待本次测试。无论分数如何，请一定记得，我们始终都在你身边。</p>
            <p>SCL-90心理健康自评量表涵盖了情绪状态、思维模式、人际关系、生活习惯等多个维度。它就像一面温柔的镜子，帮助你更清晰地看见自己当下的心理状态。量表得分仅仅是近期心理感受的投射，是了解自己的一个工具，而非对你的终极评价。</p>
            <p>若某些因子得分较高，或许只是说明你最近在这些方面暂时感受到了压力或困扰。这是非常正常的，每个人在不同的人生阶段都会遇到类似的挑战。这绝不等于你存在严重的问题，更不代表你“不正常”。</p>
            <p>如果你发现自己在多个维度上长期感到不适，不妨多给自己一些关注和照顾。试着调整作息、寻找适合自己的放松方式、或和信任的人倾诉。倘若情绪已经悄悄影响到了日常生活，且靠自己难以调节，也请不要犹豫，及时寻求专业的心理咨询或帮助。</p>
            <p>要知道，心理健康和身体健康同样重要，而你，本就值得被好好关心与坚定支持。</p>
          </div>
        </div>

        {/* Classification Standards */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">测试情况分级标准</h3>
          <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center">
                           <span className="w-12 h-7 bg-green-500 text-white text-sm font-medium rounded-full mr-3 flex items-center justify-center whitespace-nowrap leading-7">有点</span>
                            <span>平均分1.0-2.0分，症状轻微或偶尔出现</span>
                          </div>
                          <div className="flex items-center">
                           <span className="w-12 h-7 bg-green-700 text-white text-sm font-medium rounded-full mr-3 flex items-center justify-center whitespace-nowrap leading-7">轻微</span>
                            <span>平均分2.0-3.0分，症状明显但不影响日常生活</span>
                          </div>
                          <div className="flex items-center">
                           <span className="w-12 h-7 bg-orange-500 text-white text-sm font-medium rounded-full mr-3 flex items-center justify-center whitespace-nowrap leading-7">中度</span>
                            <span>平均分3.0-4.0分，症状明显且对日常生活有一定影响</span>
                          </div>
                          <div className="flex items-center">
                           <span className="w-12 h-7 bg-red-500 text-white text-sm font-medium rounded-full mr-3 flex items-center justify-center whitespace-nowrap leading-7">重度</span>
                            <span>平均分4.0-5.0分，症状严重且明显影响日常生活</span>
                          </div>
            </div>
        </div>

        {/* Chinese Norm Interpretation */}
        <div className="mt-8 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6">
          <p className="text-sm text-gray-600 leading-relaxed">按中国常模结果，如果您的SCL90测试总分超过160分或单项均分超过2分，提示可能有一定心理健康问题，应作进一步检查。总分超过200分，说明你有很明显的心理问题，可求助于心理咨询。总分大于250分则比较严重，需要做医学上的详细检查，很可能需要针对性的心理治疗或在医生的指导下服药。</p>
        </div>

        {/* Reset Button */}
        <div className="mt-8 text-center">
          <button
            onClick={onReset}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-8 md:py-3 md:px-12 rounded-lg shadow-md transition-colors"
          >
            重新测试
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
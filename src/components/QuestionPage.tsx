import React, { useState, useEffect } from 'react';
import { questions } from '../data/questions';
import { useTestContext } from '../context/TestContext';

interface QuestionPageProps {
  onSubmit: () => void;
}

const QuestionPage: React.FC<QuestionPageProps> = ({ onSubmit }) => {
  const { answers, currentQuestionIndex, setAnswer, nextQuestion, prevQuestion } = useTestContext();
  const [selectedScore, setSelectedScore] = useState<number | null>(null);
  const currentQuestion = questions[currentQuestionIndex];
  

  // Check if current question has already been answered
  useEffect(() => {
    const existingAnswer = answers.find(a => a.questionId === currentQuestion.id);
    setSelectedScore(existingAnswer ? existingAnswer.score : null);
  }, [currentQuestion, answers]);

  const handleAnswerSelect = (score: number) => {
    setSelectedScore(score);
    setAnswer(currentQuestion.id, score);

    // Automatically proceed to next question after 0.3 seconds
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        nextQuestion();
      }
    }, 300);
  };

  const handlePrevQuestion = () => {
    prevQuestion();
  };

  const handleSubmit = () => {
    onSubmit();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="max-w-2xl w-full mx-auto bg-white rounded-2xl shadow-lg p-4 md:p-6">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <div>答题进度 {currentQuestionIndex + 1} / 90</div>
            <div>已答题: {answers.length} 未答题: {questions.length - answers.length}</div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-500 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">{currentQuestion.text}</h2>
        </div>

        {/* Options */}
        <div className="space-y-4 mb-8">
          {[1, 2, 3, 4, 5].map(score => {
            const labelText = `${score}分 - ${score === 1 ? '完全没有' : score === 2 ? '轻度' : score === 3 ? '中度' : score === 4 ? '偏重' : '严重'}`;
            const isSelected = selectedScore === score;

            return (
              <div key={score}>
                <label
                  className={`flex items-center p-[9.6px] md:p-[12.8px] rounded-lg border-2 cursor-pointer transition-all duration-300 ${isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}`}
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestion.id}`}
                    value={score}
                    checked={isSelected}
                    onChange={() => handleAnswerSelect(score)}
                    className="w-4 h-4 text-blue-600"
                    disabled={false}
                  />
                  <span className="ml-3 text-sm md:text-base text-gray-700">{labelText}</span>
                </label>
              </div>
            );
          })}
        </div>

        {/* Buttons */}
        <div className="flex flex-row w-full gap-3 justify-between items-center">
          <button
            onClick={handlePrevQuestion}
            disabled={currentQuestionIndex === 0}
            className={`w-full py-2 px-4 sm:w-auto sm:py-3 sm:px-8 rounded-lg font-bold transition-all duration-300 ${currentQuestionIndex === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
          >
            上一题
          </button>

          {currentQuestionIndex === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="w-full sm:w-auto py-2 px-4 sm:py-3 sm:px-8 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              提交
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              disabled={selectedScore === null}
              className={`w-full sm:w-auto py-2 px-4 sm:py-3 sm:px-8 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 ${selectedScore === null ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              下一题
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionPage;
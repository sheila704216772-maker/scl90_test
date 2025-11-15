import React, { createContext, useState, useContext, type ReactNode } from 'react';
import { questions, factorMappings, factorExplanations } from '../data/questions';
import type { Answer, TestResults, FactorResult, TestContextType } from '../types';

const initialContext: TestContextType = {
  answers: [],
  currentQuestionIndex: 0,
  setAnswer: () => {},
  nextQuestion: () => {},
  prevQuestion: () => {},
  calculateResults: () => { throw new Error('calculateResults not implemented'); },
  resetTest: () => {},
};

const TestContext = createContext<TestContextType>(initialContext);

export const TestProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  const setAnswer = (questionId: number, score: number) => {
    setAnswers(prevAnswers => {
      const existingAnswerIndex = prevAnswers.findIndex(answer => answer.questionId === questionId);
      if (existingAnswerIndex !== -1) {
        // Update existing answer
        const newAnswers = [...prevAnswers];
        newAnswers[existingAnswerIndex] = { questionId, score };
        return newAnswers;
      } else {
        // Add new answer
        return [...prevAnswers, { questionId, score }];
      }
    });
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateFactorStatus = (averageScore: number): '有点' | '轻微' | '中度' | '重度' => {
    if (averageScore < 2.0) return '有点';
    if (averageScore < 3.0) return '轻微';
    if (averageScore < 4.0) return '中度';
    return '重度';
  };

  const calculateResults = (): TestResults => {
    const totalScore = answers.reduce((sum, answer) => sum + answer.score, 0);
    const averageScore = totalScore / questions.length;
    const answeredQuestions = answers.length;
    const unansweredQuestions = questions.length - answeredQuestions;

    const factorResults: FactorResult[] = Object.entries(factorMappings).map(([factorName, questionIds]) => {
      const relevantAnswers = answers.filter(answer => questionIds.includes(answer.questionId));
      const totalFactorScore = relevantAnswers.reduce((sum, answer) => sum + answer.score, 0);
      const averageFactorScore = totalFactorScore / questionIds.length;
      const status = calculateFactorStatus(averageFactorScore);

      return {
        name: factorName,
        totalScore: totalFactorScore,
        averageScore: parseFloat(averageFactorScore.toFixed(2)),
        status: status,
        explanation: factorExplanations[factorName] || '',
      };
    });

    const positiveItems = answers.filter(answer => answer.score >= 1).length;

    return {
      totalScore,
      averageScore: parseFloat(averageScore.toFixed(2)),
      factorResults,
      positiveItems,
      answeredQuestions,
      unansweredQuestions,
    };
  };

  const resetTest = () => {
    setAnswers([]);
    setCurrentQuestionIndex(0);
  };

  const contextValue: TestContextType = {
    answers,
    currentQuestionIndex,
    setAnswer,
    nextQuestion,
    prevQuestion,
    calculateResults,
    resetTest,
  };

  return <TestContext.Provider value={contextValue}>{children}</TestContext.Provider>;
};

export const useTestContext = () => {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error('useTestContext must be used within a TestProvider');
  }
  return context;
};
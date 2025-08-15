import { useState, useEffect } from "react";
import { type QuestionWithProgress } from "@shared/schema";
import { calculateSM2, mapAnswerToQuality } from "@/lib/spaced-repetition";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";

interface StudyModalProps {
  isOpen: boolean;
  onClose: () => void;
  questions: QuestionWithProgress[];
  topicTitle?: string;
  userId: string;
}

export function StudyModal({ isOpen, onClose, questions, topicTitle, userId }: StudyModalProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [confidence, setConfidence] = useState(3);
  const [isDifficult, setIsDifficult] = useState(false);

  const queryClient = useQueryClient();

  const updateProgressMutation = useMutation({
    mutationFn: async ({ questionId, progressData }: { questionId: string; progressData: any }) => {
      return apiRequest("POST", `/api/users/${userId}/progress/${questionId}`, progressData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users", userId, "stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/topics", "progress", userId] });
    },
  });

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    if (isOpen && currentQuestion) {
      setStartTime(Date.now());
      setSelectedAnswer(null);
      setShowExplanation(false);
      setConfidence(3);
      setIsDifficult(currentQuestion.progress?.isDifficult || false);
    }
  }, [currentQuestionIndex, isOpen, currentQuestion]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const responseTime = Date.now() - startTime;
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const quality = mapAnswerToQuality(isCorrect, responseTime, confidence);

    const currentProgress = currentQuestion.progress;
    const sm2Result = calculateSM2(
      quality,
      currentProgress?.easeFactor || 2.5,
      currentProgress?.interval || 1,
      currentProgress?.repetitions || 0
    );

    const newCorrectAnswers = (currentProgress?.correctAnswers || 0) + (isCorrect ? 1 : 0);
    const newTotalAttempts = (currentProgress?.totalAttempts || 0) + 1;

    const progressData = {
      easeFactor: sm2Result.easeFactor,
      interval: sm2Result.interval,
      repetitions: sm2Result.repetitions,
      nextReview: sm2Result.nextReview,
      isLearned: sm2Result.repetitions > 0,
      isDifficult: isDifficult,
      correctAnswers: newCorrectAnswers,
      totalAttempts: newTotalAttempts,
      lastStudied: new Date(),
    };

    updateProgressMutation.mutate({
      questionId: currentQuestion.id,
      progressData,
    });

    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onClose();
    }
  };

  const handleSkipQuestion = () => {
    handleNextQuestion();
  };

  const toggleDifficult = () => {
    setIsDifficult(!isDifficult);
  };

  const getProgressPercentage = () => {
    return Math.round(((currentQuestionIndex + 1) / questions.length) * 100);
  };

  if (!isOpen || !currentQuestion) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-testid="study-modal">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <i className="fas fa-book text-white"></i>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900" data-testid="study-modal-topic">
                {topicTitle || "Učenje"}
              </h2>
              <p className="text-sm text-gray-600" data-testid="study-modal-progress">
                Pitanje {currentQuestionIndex + 1} od {questions.length}
              </p>
            </div>
          </div>
          <button 
            className="p-2 text-gray-400 hover:text-gray-600"
            onClick={onClose}
            data-testid="button-close-modal"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-3 bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Napredak</span>
            <span className="text-sm font-medium text-gray-900" data-testid="progress-percentage">
              {getProgressPercentage()}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300" 
              style={{ width: `${getProgressPercentage()}%` }}
              data-testid="progress-bar"
            ></div>
          </div>
        </div>

        {/* Question Content */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="question-text">
              {currentQuestion.question}
            </h3>
            
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === currentQuestion.correctAnswer;
                const showCorrect = showExplanation && isCorrect;
                const showIncorrect = showExplanation && isSelected && !isCorrect;

                let bgColor = "bg-gray-50";
                if (showCorrect) bgColor = "bg-green-100";
                else if (showIncorrect) bgColor = "bg-red-100";
                else if (isSelected) bgColor = "bg-blue-50";

                return (
                  <label 
                    key={index}
                    className={`flex items-start space-x-3 p-4 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors ${bgColor}`}
                    onClick={() => handleAnswerSelect(index)}
                    data-testid={`answer-option-${index}`}
                  >
                    <input 
                      type="radio" 
                      name="answer" 
                      value={index}
                      checked={isSelected}
                      onChange={() => handleAnswerSelect(index)}
                      className="mt-1 w-4 h-4 text-primary"
                      disabled={showExplanation}
                    />
                    <div>
                      <span className="font-medium text-gray-900">
                        {String.fromCharCode(65 + index)})
                      </span>
                      <span className="text-gray-700 ml-2">{option}</span>
                      {showCorrect && (
                        <i className="fas fa-check text-green-600 ml-2"></i>
                      )}
                      {showIncorrect && (
                        <i className="fas fa-times text-red-600 ml-2"></i>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>

            {showExplanation && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-primary">
                <h4 className="font-medium text-gray-900 mb-2">Objašnjenje:</h4>
                <p className="text-gray-700" data-testid="question-explanation">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}
          </div>

          {/* Confidence and Difficulty Controls */}
          {!showExplanation && (
            <div className="mb-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sigurnost odgovora:
                </label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <button
                      key={level}
                      onClick={() => setConfidence(level)}
                      className={`px-3 py-1 rounded text-sm ${
                        confidence === level 
                          ? "bg-primary text-white" 
                          : "bg-gray-200 text-gray-700"
                      }`}
                      data-testid={`confidence-${level}`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <button 
              className="px-4 py-2 text-gray-600 hover:text-gray-800 flex items-center space-x-2"
              onClick={toggleDifficult}
              data-testid="button-toggle-difficult"
            >
              <i className={`fas fa-bookmark ${isDifficult ? 'text-accent' : ''}`}></i>
              <span>{isDifficult ? 'Ukloni oznaku' : 'Označi kao teško'}</span>
            </button>

            <div className="flex space-x-3">
              {!showExplanation ? (
                <>
                  <Button 
                    variant="secondary" 
                    onClick={handleSkipQuestion}
                    data-testid="button-skip"
                  >
                    Preskoči
                  </Button>
                  <Button 
                    onClick={handleSubmitAnswer}
                    disabled={selectedAnswer === null || updateProgressMutation.isPending}
                    data-testid="button-submit-answer"
                  >
                    {updateProgressMutation.isPending ? "Čuva se..." : "Potvrdi odgovor"}
                  </Button>
                </>
              ) : (
                <Button 
                  onClick={handleNextQuestion}
                  data-testid="button-next-question"
                >
                  {currentQuestionIndex < questions.length - 1 ? "Sljedeće pitanje" : "Završi"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

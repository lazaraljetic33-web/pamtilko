import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { NavigationHeader } from "@/components/navigation-header";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type TopicWithProgress, type Question } from "@shared/schema";

const DEMO_USER_ID = "demo-user";

export default function QuizPage() {
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [questionCount, setQuestionCount] = useState<string>("10");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizStartTime, setQuizStartTime] = useState<number>(0);

  const { data: topics, isLoading: topicsLoading } = useQuery<TopicWithProgress[]>({
    queryKey: ["/api/topics", "progress", DEMO_USER_ID],
  });

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isQuizActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isQuizActive, timeLeft]);

  const startQuiz = async () => {
    setIsLoading(true);
    try {
      let endpoint;
      if (selectedTopic === "all") {
        endpoint = `/api/quiz/random?limit=${questionCount}`;
      } else {
        endpoint = `/api/topics/${selectedTopic}/questions`;
      }
      
      const response = await fetch(endpoint);
      let quizQuestions = await response.json();

      if (selectedTopic !== "all" && quizQuestions.length > parseInt(questionCount)) {
        // Shuffle and limit questions if specific topic selected
        quizQuestions = quizQuestions.sort(() => Math.random() - 0.5).slice(0, parseInt(questionCount));
      }

      if (quizQuestions.length === 0) {
        alert("Nema dostupnih pitanja za quiz.");
        return;
      }

      setQuestions(quizQuestions);
      setAnswers(new Array(quizQuestions.length).fill(null));
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setIsQuizActive(true);
      setShowResults(false);
      setQuizStartTime(Date.now());
      
      // Set timer (2 minutes per question)
      setTimeLeft(quizQuestions.length * 120); // 2 minutes per question
    } catch (error) {
      console.error("Failed to start quiz:", error);
      alert("Greška pri pokretanju quiz-a. Pokušajte ponovo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTimeUp = () => {
    finishQuiz();
  };

  const selectAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(answers[currentQuestionIndex + 1]);
    } else {
      finishQuiz();
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(answers[currentQuestionIndex - 1]);
    }
  };

  const finishQuiz = () => {
    setIsQuizActive(false);
    setShowResults(true);
  };

  const restartQuiz = () => {
    setIsQuizActive(false);
    setShowResults(false);
    setQuestions([]);
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setTimeLeft(0);
  };

  const getQuizResults = () => {
    const correctAnswers = answers.reduce((count, answer, index) => {
      if (answer === questions[index]?.correctAnswer) {
        return count + 1;
      }
      return count;
    }, 0);

    const totalQuestions = questions.length;
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    const timeSpent = Math.round((Date.now() - quizStartTime) / 1000);

    return { correctAnswers, totalQuestions, percentage, timeSpent };
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const currentQuestion = questions[currentQuestionIndex];

  if (!isQuizActive && !showResults) {
    return (
      <div className="min-h-screen bg-surface">
        <NavigationHeader />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-question-circle text-white text-2xl"></i>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz</h1>
              <p className="text-gray-600">Testiraj svoje znanje iz ustavnog prava</p>
            </div>

            <div className="max-w-lg mx-auto space-y-6">
              {/* Quiz Configuration */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tema
                  </label>
                  <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                    <SelectTrigger data-testid="select-quiz-topic">
                      <SelectValue placeholder="Odaberi temu" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Sve teme</SelectItem>
                      {topics?.map((topic) => (
                        <SelectItem key={topic.id} value={topic.id}>
                          {topic.order}. {topic.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Broj pitanja
                  </label>
                  <Select value={questionCount} onValueChange={setQuestionCount}>
                    <SelectTrigger data-testid="select-question-count">
                      <SelectValue placeholder="Broj pitanja" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 pitanja</SelectItem>
                      <SelectItem value="10">10 pitanja</SelectItem>
                      <SelectItem value="15">15 pitanja</SelectItem>
                      <SelectItem value="20">20 pitanja</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Quiz Info */}
              <div className="bg-orange-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                  <i className="fas fa-info-circle text-accent mr-2"></i>
                  Informacije o quiz-u
                </h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Imate 2 minute po pitanju</li>
                  <li>• Možete se vraćati na prethodna pitanja</li>
                  <li>• Odgovori se automatski čuvaju</li>
                  <li>• Rezultati se prikazuju na kraju</li>
                </ul>
              </div>

              <Button
                onClick={startQuiz}
                disabled={isLoading || topicsLoading}
                className="w-full py-3 text-lg bg-accent hover:bg-orange-600"
                data-testid="button-start-quiz"
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Priprema quiz...
                  </>
                ) : (
                  <>
                    <i className="fas fa-play mr-2"></i>
                    Započni quiz
                  </>
                )}
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (showResults) {
    const results = getQuizResults();
    
    return (
      <div className="min-h-screen bg-surface">
        <NavigationHeader />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <div className="text-center mb-8">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                results.percentage >= 80 ? 'bg-secondary' : 
                results.percentage >= 60 ? 'bg-accent' : 'bg-red-500'
              }`}>
                <i className={`text-white text-2xl ${
                  results.percentage >= 80 ? 'fas fa-trophy' :
                  results.percentage >= 60 ? 'fas fa-medal' : 'fas fa-times'
                }`}></i>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Rezultati quiz-a</h1>
              <p className="text-gray-600">
                {results.percentage >= 80 ? 'Odličan rezultat!' :
                 results.percentage >= 60 ? 'Dobar rezultat!' : 'Trebate više vježbe.'}
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              {/* Results Overview */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary" data-testid="quiz-correct-answers">
                    {results.correctAnswers}
                  </div>
                  <div className="text-sm text-gray-600">Tačni odgovori</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900" data-testid="quiz-total-questions">
                    {results.totalQuestions}
                  </div>
                  <div className="text-sm text-gray-600">Ukupno pitanja</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="quiz-percentage">
                    {results.percentage}%
                  </div>
                  <div className="text-sm text-gray-600">Postotak</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent" data-testid="quiz-time">
                    {formatTime(results.timeSpent)}
                  </div>
                  <div className="text-sm text-gray-600">Vrijeme</div>
                </div>
              </div>

              {/* Question Review */}
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Pregled odgovora</h2>
                {questions.map((question, index) => {
                  const userAnswer = answers[index];
                  const isCorrect = userAnswer === question.correctAnswer;
                  
                  return (
                    <div key={question.id} className="bg-gray-50 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="font-medium text-gray-900 flex-1" data-testid={`review-question-${index}`}>
                          {index + 1}. {question.question}
                        </h3>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          isCorrect ? 'bg-secondary' : 'bg-red-500'
                        }`}>
                          <i className={`fas ${isCorrect ? 'fa-check' : 'fa-times'} text-white text-sm`}></i>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        {question.options.map((option, optionIndex) => {
                          const isUserAnswer = userAnswer === optionIndex;
                          const isCorrectAnswer = optionIndex === question.correctAnswer;
                          
                          let bgColor = '';
                          if (isCorrectAnswer) bgColor = 'bg-green-100';
                          else if (isUserAnswer && !isCorrectAnswer) bgColor = 'bg-red-100';
                          
                          return (
                            <div key={optionIndex} className={`p-2 rounded ${bgColor}`}>
                              <span className="font-medium">
                                {String.fromCharCode(65 + optionIndex)})
                              </span>
                              <span className="ml-2">{option}</span>
                              {isCorrectAnswer && <i className="fas fa-check text-green-600 ml-2"></i>}
                              {isUserAnswer && !isCorrectAnswer && <i className="fas fa-times text-red-600 ml-2"></i>}
                            </div>
                          );
                        })}
                      </div>
                      
                      <div className="mt-4 p-3 bg-blue-50 rounded border-l-4 border-primary">
                        <p className="text-sm text-gray-700">{question.explanation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex space-x-4 mt-8">
                <Button onClick={restartQuiz} className="flex-1" data-testid="button-new-quiz">
                  <i className="fas fa-redo mr-2"></i>
                  Novi quiz
                </Button>
                <Button variant="secondary" onClick={() => window.location.href = "/"} className="flex-1" data-testid="button-back-home">
                  <i className="fas fa-home mr-2"></i>
                  Početna
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <NavigationHeader />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          {/* Quiz Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <i className="fas fa-question-circle text-white"></i>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Quiz</h2>
                <p className="text-sm text-gray-600" data-testid="quiz-progress">
                  Pitanje {currentQuestionIndex + 1} od {questions.length}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-accent">
                <i className="fas fa-clock"></i>
                <span className="font-medium" data-testid="quiz-timer">
                  {formatTime(timeLeft)}
                </span>
              </div>
              <Button variant="outline" onClick={finishQuiz} data-testid="button-finish-quiz">
                Završi
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="px-6 py-3 bg-gray-50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Napredak</span>
              <span className="text-sm font-medium text-gray-900">
                {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                data-testid="quiz-progress-bar"
              ></div>
            </div>
          </div>

          {/* Question Content */}
          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6" data-testid="quiz-question">
                {currentQuestion?.question}
              </h3>
              
              <div className="space-y-3">
                {currentQuestion?.options.map((option, index) => (
                  <label 
                    key={index}
                    className={`flex items-start space-x-3 p-4 rounded-lg cursor-pointer transition-colors ${
                      selectedAnswer === index ? 'bg-orange-50 border border-accent' : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                    onClick={() => selectAnswer(index)}
                    data-testid={`quiz-option-${index}`}
                  >
                    <input 
                      type="radio" 
                      name="quiz-answer" 
                      value={index}
                      checked={selectedAnswer === index}
                      onChange={() => selectAnswer(index)}
                      className="mt-1 w-4 h-4 text-accent"
                    />
                    <div>
                      <span className="font-medium text-gray-900">
                        {String.fromCharCode(65 + index)})
                      </span>
                      <span className="text-gray-700 ml-2">{option}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between">
              <Button 
                variant="outline"
                onClick={previousQuestion}
                disabled={currentQuestionIndex === 0}
                data-testid="button-previous-question"
              >
                <i className="fas fa-chevron-left mr-2"></i>
                Prethodno
              </Button>

              <div className="flex items-center space-x-2">
                {questions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentQuestionIndex(index);
                      setSelectedAnswer(answers[index]);
                    }}
                    className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                      index === currentQuestionIndex ? 'bg-accent text-white' :
                      answers[index] !== null ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                    data-testid={`question-nav-${index}`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <Button 
                onClick={nextQuestion}
                className="bg-accent hover:bg-orange-600"
                data-testid="button-next-question"
              >
                {currentQuestionIndex === questions.length - 1 ? (
                  <>Završi quiz<i className="fas fa-flag ml-2"></i></>
                ) : (
                  <>Sljedeće<i className="fas fa-chevron-right ml-2"></i></>
                )}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
